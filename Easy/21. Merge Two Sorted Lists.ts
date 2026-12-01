// Question:
// You are given the heads of two sorted linked lists list1 and list2.

// Merge the two lists into one sorted list. The merged list must contain all the original nodes, with their links rearranged so that the values are in non-decreasing order.

// Return the head of the merged linked list.

 

// Example 1:


// Input: list1 = [1,2,4], list2 = [1,3,4]
// Output: [1,1,2,3,4,4]
// Example 2:

// Input: list1 = [], list2 = []
// Output: []
// Example 3:

// Input: list1 = [], list2 = [0]
// Output: [0]
 

// Constraints:

// The number of nodes in both lists is in the range [0, 50].
// -100 <= Node.val <= 100
// Both list1 and list2 are sorted in non-decreasing order.

//  Definition for singly-linked list.
  class ListNode {
     val: number
     next: ListNode | null
     constructor(val?: number, next?: ListNode | null) {
         this.val = (val===undefined ? 0 : val)
         this.next = (next===undefined ? null : next)
     }
 }
 


function mergeTwoLists(list1: ListNode | null, list2: ListNode | null): ListNode | null {

    let dummyNode= new ListNode(0);
    let mergePointer=dummyNode;

    while(list1!==null && list2!==null){
       if(list1.val <= list2.val){
           mergePointer.next=list1;
           list1=list1.next;
       }
       else{
              mergePointer.next=list2;
              list2=list2.next;
       }
       
       mergePointer=mergePointer.next;

 
}
if(list1!==null){
    mergePointer.next=list1;

}
else{
    mergePointer.next=list2;
}

return dummyNode.next;
}
const list1 = new ListNode(1, new ListNode(2, new ListNode(4)));
const list2 = new ListNode(1, new ListNode(3, new ListNode(4)));
mergeTwoLists(list1, list2); // Output: [1,1,2,3,4,4]

