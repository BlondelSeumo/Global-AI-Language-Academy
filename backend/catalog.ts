import {languages,levels,courseFor,translatedWords,expanded05} from '../src/curriculum';
import intro from '../src/content/introductions.json';
export function catalog(){return languages.flatMap(([language])=>levels.flatMap(level=>courseFor(language,level).map((content,position)=>({id:content.id,language,level,position,content,translations:Object.fromEntries(languages.map(([code])=>[code,translatedWords(content,code)])),expanded:expanded05[content.id]??null}))));}
export {languages,levels,intro};
