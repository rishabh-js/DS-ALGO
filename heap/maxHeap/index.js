const MaxHeapDS = require('./maxHeap');
const MaxPriorityQueues = require('./maxPriorityQueue');


const list = [9,6,2,1,4,5];
const instance = new MaxHeapDS(list);

console.log('initial list', list);
console.log('maxHeapifiedList', instance.list);

const queue = [1,8,5,63,48,12,15,19,20];
const maxPriorityQueue = new MaxPriorityQueues(queue);
console.log(maxPriorityQueue.list);
maxPriorityQueue.insert(67);
console.log(maxPriorityQueue.list);

console.log(maxPriorityQueue.max());
console.log(maxPriorityQueue.extractMax());
console.log(maxPriorityQueue.list);
