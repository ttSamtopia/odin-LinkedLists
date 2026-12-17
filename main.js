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

console.log(list.at(0), list.at(2), list.at(3), list.at(-1));
console.log(emptyList.at(0));

console.log(emptyList.pop());
console.log(
	oneNodeList.pop(),
	oneNodeList.size(),
	oneNodeList.head(),
	oneNodeList.tail(),
);
console.log(list.pop(), list.size(), list.head(), list.tail());
console.log(list.pop(), list.pop(), list.pop(), list.size());
list.append("fish");
console.log(list.size(), list.head(), list.tail());

const searchList = new LinkedList();
searchList.append("dog");
searchList.append("cat");
searchList.append("dog");
console.log(
	searchList.contains("cat"),
	searchList.contains("fish"),
	emptyList.contains("dog"),
);
console.log(
	searchList.findIndex("dog"),
	searchList.findIndex("cat"),
	searchList.findIndex("fish"),
	emptyList.findIndex("dog"),
);

console.log(searchList.toString());
console.log(list.toString());
console.log(`[${emptyList.toString()}]`);

const petList = new LinkedList();
petList.append("dog");
petList.append("cat");
petList.append("parrot");
petList.append("hamster");
petList.append("snake");
petList.append("turtle");
console.log(petList.toString());

const numberList = new LinkedList();
numberList.append(1);
numberList.append(2);
numberList.append(3);
numberList.insertAt(1, 10, 11);
console.log(
	numberList.toString(),
	numberList.size(),
	numberList.head(),
	numberList.tail(),
);

const frontList = new LinkedList();
frontList.append(1);
frontList.append(2);
frontList.insertAt(0, 10, 11);
console.log(
	frontList.toString(),
	frontList.size(),
	frontList.head(),
	frontList.tail(),
);

const endList = new LinkedList();
endList.append(1);
endList.append(2);
endList.insertAt(2, 10, 11);
console.log(endList.toString(), endList.size(), endList.head(), endList.tail());

const insertEmptyList = new LinkedList();
insertEmptyList.insertAt(0, 5, 6);
console.log(insertEmptyList.toString(), insertEmptyList.size());

const removeList = new LinkedList();
removeList.append(1);
removeList.append(2);
removeList.append(3);
removeList.append(4);
removeList.removeAt(0);
console.log(
	removeList.toString(),
	removeList.size(),
	removeList.head(),
	removeList.tail(),
);
removeList.removeAt(1);
console.log(
	removeList.toString(),
	removeList.size(),
	removeList.head(),
	removeList.tail(),
);
removeList.removeAt(1);
console.log(
	removeList.toString(),
	removeList.size(),
	removeList.head(),
	removeList.tail(),
);
removeList.removeAt(0);
console.log(
	`[${removeList.toString()}]`,
	removeList.size(),
	removeList.head(),
	removeList.tail(),
);
removeList.insertAt(0, "back");
console.log(
	removeList.toString(),
	removeList.size(),
	removeList.head(),
	removeList.tail(),
);
