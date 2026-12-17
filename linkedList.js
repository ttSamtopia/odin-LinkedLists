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

	head() {
		return this.headNode === null ? undefined : this.headNode.value;
	}

	tail() {
		let currentNode = this.headNode;
		if (currentNode === null) {
			return undefined;
		} else {
			while (currentNode.nextNode !== null) {
				currentNode = currentNode.nextNode;
			}
			return currentNode.value;
		}
	}

	size() {
		let count = 0;
		if (this.headNode === null) {
			return count;
		} else {
			let currentNode = this.headNode;
			count++;
			while (currentNode.nextNode !== null) {
				currentNode = currentNode.nextNode;
				count++;
			}
			return count;
		}
	}
}
