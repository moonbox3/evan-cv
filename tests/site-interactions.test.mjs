import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const source=readFileSync(new URL('../assets/site-interactions.js',import.meta.url),'utf8');
function fixture({host='evanm.me',protocol='https:',pathname='/',gtag}={}) {
  const listeners=[];const calls=[];
  const window={location:{hostname:host,protocol,pathname,href:`${protocol}//${host}${pathname}?email=secret@example.com#secret`},gtag:gtag||((...args)=>calls.push(args))};
  const document={addEventListener(type,handler){if(type==='click')listeners.push(handler);}};
  const context=vm.createContext({window,document,URL});
  const run=()=>vm.runInContext(source,context);run();
  return {calls,run,listeners,click(href,section,nested=false){const anchor={href,closest:selector=>selector===section?{}:null};const el={closest:selector=>selector==='a[href]'?anchor:null};for(const handler of listeners)handler({target:nested?{parentElement:el}:el});}};
}
test('tracks only fixed interaction categories for real site destinations',()=>{
 const f=fixture();
 for(const [href,section] of [['mailto:private@example.com','.contact-row'],['https://linkedin.com/in/name?email=secret@example.com','.contact-row'],['https://github.com/moonbox3','.contact-row'],['https://apps.apple.com/us/app/id1','.project-card'],['https://gettruefast.com/?token=secret','.project-card'],['https://github.com/microsoft/agent-framework','.project-card'],['https://doi.org/1','.paper-card'],['https://evanm.me/blog/post?key=secret',null]])f.click(href,section,true);
 assert.deepEqual(f.calls.map(c=>c[1]),['cv_contact_email_click','cv_contact_linkedin_click','cv_contact_github_click','cv_app_store_click','cv_project_website_click','cv_project_github_click','cv_paper_click','cv_blog_click']);
 for(const [kind,,params] of f.calls){assert.equal(kind,'event');assert.equal(params.page_location,'https://evanm.me/');assert.equal(params.page_path,'/');assert.ok(!JSON.stringify(params).includes('secret'));assert.ok(!JSON.stringify(params).includes('private'));}
});
test('does not track lookalike, HTTP, preview, or unrelated destinations',()=>{
 const f=fixture();
 for(const [url,section] of [['https://linkedin.com.evil.test/path','.contact-row'],['http://linkedin.com/in/name','.contact-row'],['https://apps.apple.com.evil.test/a','.project-card'],['javascript:alert(1)','.project-card'],['https://evil.test/','.project-card'],['https://someone:pass@github.com/x','.project-card'],['https://evanm.me.evil.test/blog/',null]])f.click(url,section);
 assert.equal(f.calls.length,0);
 for(const host of ['localhost','evanm.me.evil.test','moonbox3.github.io']){const other=fixture({host});other.click('mailto:private@example.com','.contact-row');assert.equal(other.calls.length,0);}
});
test('repeated initialization does not duplicate events; click remains safe when GA throws',()=>{
 const f=fixture({pathname:'/blog/article/'});f.run();assert.equal(f.listeners.length,1);f.click('https://evanm.me/blog/another',null);assert.equal(f.calls.length,1);assert.equal(f.calls[0][2].page_location,'https://evanm.me/blog/');
 const blocked=fixture({gtag:()=>{throw Error('blocked')}});assert.doesNotThrow(()=>blocked.click('mailto:private@example.com','.contact-row'));
});
test('RollBloom uses the existing project website event only for the official host', () => {
  const f = fixture();
  f.click('https://rollbloom.app', '.project-card');
  f.click('https://rollbloom.app.example.com', '.project-card');
  assert.deepEqual(f.calls.map(call => call[1]), ['cv_project_website_click']);
});
