import * as THREE from 'three';
import { title } from './title.js'
const div = document.createElement("div");
div.id = 'titlescreen';

div.innerHTML = `
  <img src="assets/operationicon.png" class="mainicon" alt="icon" width="80" height="50">
`

function main() {
  starttitle();
}