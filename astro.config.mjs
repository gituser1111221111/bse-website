import fs from 'node:fs'
const read = name => JSON.parse(fs.readFileSync('data/'+name+'.json','utf8'))
const ids = new Set(read('groups').groups.map(g=>g.id))
for(const key of ['pitches','new-member-pitches','holdings']){
 const data=read(key)
 for(const item of data.pitches??data.holdings) if(!ids.has(item.industry)) throw Error(key+' unknown industry '+item.industry)
}
export default {output:'static'}
