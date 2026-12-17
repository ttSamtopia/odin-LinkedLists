import { LinkedList } from "./linkedList.js";

const emptyList = new LinkedList();
console.log(emptyList.size(), emptyList.head(), emptyList.tail());

const oneNodeList = new LinkedList();
oneNodeList.append("dog");
console.log(oneNodeList.size(), oneNodeList.head(), oneNodeList.tail());

const list = new LinkedList();
list.append("dog");
list.append("cat");
list.prepend("parrot");
console.log(JSON.stringify(list, null, 2));
console.log(list.size(), list.head(), list.tail());
