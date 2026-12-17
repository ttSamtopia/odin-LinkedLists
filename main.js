import { LinkedList } from "./linkedList.js";

const list = new LinkedList();
list.append("dog");
list.append("cat");
list.prepend("parrot");
console.log(JSON.stringify(list, null, 2));
