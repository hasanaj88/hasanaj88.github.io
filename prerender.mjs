import {createServer} from 'vite';
import {renderToString} from 'react-dom/server';
import React from 'react';
import {readFile,writeFile} from 'node:fs/promises';
const server=await createServer({server:{middlewareMode:true},appType:'custom'});
try{
 const {default:App}=await server.ssrLoadModule('/src/App.tsx');
 const markup=renderToString(React.createElement(App));
 const html=await readFile('dist/index.html','utf8');
 await writeFile('dist/index.html',html.replace('<div id="root"></div>','<div id="root">'+markup+'</div>'));
}finally{await server.close()}
