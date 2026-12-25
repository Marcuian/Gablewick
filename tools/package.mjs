// Makes the portable Windows app in dist/. Run with: npm run package
import {packager} from '@electron/packager';
const out=await packager({dir:'.',name:'Gablewick',platform:process.env.TARGET||'win32',arch:'x64',out:'dist',overwrite:true,prune:true,asar:false,icon:'icon.ico',
  ignore:[/^\/(src|tools|test|docs|dist|\.github|\.git)($|\/)/,/^\/(\.gitignore|\.gitattributes|README\.md|CHANGES\.md|update\.json|package-lock\.json)$/]});
console.log('Made '+out.join(', '));
