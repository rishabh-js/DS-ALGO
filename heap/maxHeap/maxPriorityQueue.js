const MaxHeap = require("./maxHeap");

class MaxPriorityQueues extends MaxHeap {
    constructor(list) {
        super(list);
    }

    insert(val) {
        this.list.push(val);
        let i = this.list.length - 1;
        let parentIndex = this.parent(i);

        while(i > 0 && this.list[parentIndex] < this.list[i]) {
            this.swap(parentIndex, i);
            i = parentIndex;
            parentIndex = this.parent(i);
        }        
    }

    extractMax() {
        if(!this.list.length) {
            throw new Error('heap is empty');
        }
        if (this.list.length === 1) {
            return this.list.pop();
        }
        const max = this.list[0];
        const last = this.list.pop();
        this.list[0] = last;
        this.maxHeapify(0);
        return max;
    }

    max() {
        if(!this.list.length) {
            throw new Error('heap is empty');
        }
        return this.list[0];
    }

    increaseKey(i, val) {
        if(!(this.list[i] > val)) {
            throw new Error('val is smaller than current item');
        }
        this.list[i] = val;
        let j = i;
        let parentNodeIndex = this.parent(j);
        while(j > 0 && this.list[parentNodeIndex] < this.list[j]) {
            this.swap(parentNodeIndex, j);
            j = parentNodeIndex;
            parentNodeIndex = this.parent(j);
        }
    }
}

module.exports = MaxPriorityQueues;