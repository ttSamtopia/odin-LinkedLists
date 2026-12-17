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

	at(index) {
		if (index < 0) {
			return undefined;
		}
		let currentNode = this.headNode;

		for (
			let currentIndex = 0;
			currentNode !== null && currentIndex < index;
			currentIndex++
		) {
			currentNode = currentNode.nextNode;
		}

		if (currentNode === null) {
			return undefined;
		} else {
			return currentNode.value;
		}
	}

	pop() {
		const headNode = this.headNode;

		if (headNode === null) {
			return undefined;
		} else {
			this.headNode = headNode.nextNode;
			return headNode.value;
		}
	}

	findIndex(value) {
		let currentNode = this.headNode;
		let currentIndex = 0;

		while (currentNode !== null && currentNode.value !== value) {
			currentNode = currentNode.nextNode;
			currentIndex++;
		}

		if (currentNode === null) {
			return -1;
		} else {
			return currentIndex;
		}
	}

	contains(value) {
		return this.findIndex(value) !== -1;
	}

	toString() {
		if (this.headNode === null) {
			return "";
		} else {
			let result = "";
			let currentNode = this.headNode;

			while (currentNode !== null) {
				if (currentNode.nextNode !== null) {
					result += `( ${currentNode.value} ) -> `;
				} else {
					result += `( ${currentNode.value} ) -> null`;
				}
				currentNode = currentNode.nextNode;
			}

			return result;
		}
	}

	insertAt(index, ...values) {
		if (index < 0 || index > this.size()) {
			throw new RangeError("Index is not in range");
		}

		let currentNode = this.headNode;
		let previousNode = null;

		for (let currentIndex = 0; currentIndex < index; currentIndex++) {
			previousNode = currentNode;
			currentNode = currentNode.nextNode;
		}

		values.forEach((currentValue) => {
			const newNode = new Node(currentValue, currentNode);
			if (previousNode === null) {
				this.headNode = newNode;
			} else {
				previousNode.nextNode = newNode;
			}
			previousNode = newNode;
		});
	}

	removeAt(index) {
		if (index < 0 || index >= this.size()) {
			throw new RangeError("Index is not in range");
		}

		if (index === 0) {
			this.headNode = this.headNode.nextNode;
		} else {
			let currentNode = this.headNode;
			let previousNode = null;
			for (let currentIndex = 0; currentIndex < index; currentIndex++) {
				previousNode = currentNode;
				currentNode = currentNode.nextNode;
			}
			previousNode.nextNode = currentNode.nextNode;
		}
	}
}
