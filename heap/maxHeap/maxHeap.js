class MaxHeap {
    constructor(list) {
        this.list = list;
        this.buildMaxHeapify();
    }

    parent(i) {
        return Math.ceil( i / 2) - 1;
    }

    left(i) {
        return 2*i + 1;
    }

    right(i) {
        return 2*i + 2;
    }

    swap(i,j) {
        [this.list[i], this.list[j]] = [this.list[j], this.list[i]];
    }

    maxHeapify(i) {
        const leftChildIndex = this.left(i);
        const rightChildIndex = this.right(i);
        let largestValInd = i; 
        if(leftChildIndex < this.list.length && this.list[leftChildIndex] > this.list[largestValInd]) {
            largestValInd = leftChildIndex;
        }

        if(rightChildIndex < this.list.length && this.list[rightChildIndex] > this.list[largestValInd]) {
            largestValInd = rightChildIndex;
        }

        if(largestValInd !== i) {
            this.swap(largestValInd, i);
            this.maxHeapify(largestValInd);
        }
    }

    buildMaxHeapify() {
        const heapSize = this.list.length;
        const lastNonLeafNodeIndex = Math.floor(heapSize / 2) - 1;
        for(let i = lastNonLeafNodeIndex; i >= 0; i--) {
            this.maxHeapify(i);
        }
    }
}

module.exports = MaxHeap;