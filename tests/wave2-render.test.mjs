import {BUILD_PROFILE} from '../dist/build-profile.js';
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';import {parseHTML} from 'linkedom';
import {WIDGET_HTML} from '../dist/widget-document.js';import {widgetPayload} from '../dist/widget-model.js';import {WIDGETS} from '../dist/widget-registry.js';
import {Client} from '@modelcontextprotocol/sdk/client/index.js';import {InMemoryTransport} from '@modelcontextprotocol/sdk/inMemory.js';
const entry=process.env.WAVE_SERVER_ENTRY||'index';const mod=await import(`../dist/${entry}.js`);const createServer=mod.createServer??mod.default?.createServer;
const html=process.env.WAVE_WIDGET_REVERT==='1'?fs.readFileSync(new URL('./fixtures/widget-before-c1.html',import.meta.url),'utf8'):WIDGET_HTML;
function render(payload){const {window,document}=parseHTML(html);window.parent=window;window.openai={toolOutput:payload};vm.runInNewContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],{window,document,setTimeout,clearTimeout,console});return {window,document};}
function assertNoRawMarkup(root){for(const el of root.querySelectorAll('*')){if(el.closest('code'))continue;for(const child of el.childNodes){if(child.nodeType!==3)continue;assert.doesNotMatch(child.textContent,/\*\*[^\n]+?\*\*|(?<![\w_])__(?=[^\s_])[^\n]+?__(?![\w_])|(?<![\w*])\*(?=\S)[^*\n]+?\*(?![\w*])|```|~~~|^\s*---+\s*$|^\s*>\s|^\s*#{1,6}\s/m,`raw Markdown in <${el.localName}>: ${child.textContent.slice(0,220)}`);}}}
test('Markdown semantics render as DOM nodes, never injected HTML',()=>{const text='# Heading **bold**\n*italic* and `code`\n\n```js\nconst x = "<img src=x onerror=alert(1)>";\n```\n\n- first\n- **second**\n\n1. numbered\n\n> Quote *emphasis*\n\n---\n\n<img src=x onerror=alert(1)>\n| Label | Value |\n| --- | --- |\n| **TAM** | *$10* |';const {document}=render(widgetPayload('sample','Sample',text)),root=document.getElementById('sections');assertNoRawMarkup(root);for(const tag of ['strong','em','code','ul','ol','blockquote','hr','table'])assert.ok(root.querySelector(tag),tag);assert.equal(root.querySelectorAll('img,script,iframe,a').length,0);assert.match(root.textContent,/<img src=x onerror=alert\(1\)>/);assertNoRawMarkup(document.getElementById('full'));});
test('fenced headings and tables remain code in the same section',()=>{const text='## Outside\n```md\n# Inside\n| a | b |\n| --- | --- |\n```';const p=widgetPayload('x','X',text);assert.equal(p.sections.length,1);const {document}=render(p);assert.match(document.querySelector('#sections code').textContent,/# Inside/);assert.equal(document.querySelectorAll('#sections table').length,0);});
const missingFields = {
  icp_deep_dive: 'customers',
  icp_scoring_model: 'scoring criteria',
  icp_interview_synthesizer: 'interview notes',
};
const fixtures=JSON.parse(fs.readFileSync(new URL('./fixtures/wave2-widgets.json',import.meta.url)));
for(const name of Object.keys(WIDGETS))for(const kind of ['normal','weak'])test(`${name} ${kind}: real tool output has no visible formatting markers`,async()=>{const server=createServer(),client=new Client({name:'render-regression',version:'test'});const [a,b]=InMemoryTransport.createLinkedPair();await Promise.all([server.connect(a),client.connect(b)]);try{const result=await client.callTool({name,arguments:fixtures[name][kind]});if(BUILD_PROFILE.profile!=="wave" && !(await client.listTools()).tools.some(t=>t.name===name)){assert.equal(result.isError,true);assert.equal(result.structuredContent,undefined);return;}const text = result.content.filter(c => c.type === 'text').map(c => c.text).join('\n');
  const missing = kind === 'weak' && missingFields[name];
  if (missing) {
    assert.equal(result.isError, true);
    assert.equal(result.structuredContent, undefined);
    assert.ok(text.split('\n').includes('MISSING: ' + missing));
  } else {
    assert.ok(!result.isError);
  }
  const displayed=result._meta?.plainText!==undefined?result._meta:result.structuredContent?.plainText!==undefined?result.structuredContent:widgetPayload(name,WIDGETS[name],result.content.filter(c=>c.type==='text').map(c=>c.text).join('\n'));const {document}=render(displayed);assertNoRawMarkup(document.getElementById('sections'));assertNoRawMarkup(document.getElementById('full'));assert.ok(document.getElementById('sections').textContent.length>20);assert.equal(displayed.plainText,result.content.filter(c=>c.type==='text').map(c=>c.text).join('\n'));}finally{await client.close();await server.close();}});
