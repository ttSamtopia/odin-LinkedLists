import { Node } from "./node.js";

export class LinkedList {
	constructor() {
		this.headNode = null;
	}

	append(value) {
		const newNode = new Node(value);

		if (this.headNode === null) {
			this.headNode = newNode;
		} else {
			let currentNode = this.headNode;
			while (currentNode.nextNode !== null) {
				currentNode = currentNode.nextNode;
			}
			currentNode.nextNode = newNode;
		}
	}

	prepend(value) {
		const newNode = new Node(value);

		newNode.nextNode = this.headNode;
		this.headNode = newNode;
	}
}
