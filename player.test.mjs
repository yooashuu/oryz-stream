import { test } from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import config from "./lib/player-config.cjs";
import {playerUrl} from "./lib/player.ts";

const {parseServers} = config;
const servers = parseServers(readFileSync("config.yaml","utf8"));
const example = {id:"demo",name:"Cinema",movie:"https://example.org/{id}",tv:"https://example.org/{id}/{season}/{episode}"};
const parse = servers => parseServers(JSON.stringify({servers}));
test("configured URLs have no missing values",()=>{
  for(const server of servers) for(const type of ["movie","tv"]) {
    const url = playerUrl(server,type,88,2,7,46.8);
    assert.equal(url.protocol,"https:");
    assert.ok(!/[{}]/.test(decodeURI(url.href)));
    if(server.resumeParam) assert.equal(url.searchParams.get(server.resumeParam),"46");
  }
});
for(const count of [1,4,10]) test(count+" enabled servers",()=>{
  const list=Array.from({length:count},(_,i)=>({...example,id:"s"+i}));
  const result=parse([{enabled:false},...list]);
  assert.equal(result.length,count);
  assert.equal(result[0].id,"s0");
  assert.equal(playerUrl(result[count-1],"tv",88,2,7).href,"https://example.org/88/2/7");
});
test("reject invalid server settings",()=>{
  for(const rows of [[],[example,example],[{enabled:false}],[{...example,movie:"javascript:{id}"}],[{...example,tv:example.movie}],[{...example,tracker:"other"}]]) assert.throws(()=>parse(rows));
});
