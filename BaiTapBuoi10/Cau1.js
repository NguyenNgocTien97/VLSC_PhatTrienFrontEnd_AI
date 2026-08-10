// Viết hàm swapFirstLast nhận vào một mảng và trả về mảng mới sau khi đổi chỗ phần tử đầu tiên và phần tử cuối cùng. Nếu mảng có ít hơn 2 phần tử, giữ nguyên mảng.
// Sample usage print(swapFirstLast([1, 2, 3, 4, 5])); // [5, 2, 3, 4, 1] print(swapFirstLast(["a", "b", "c"])); // ["c", "b", "a"] print(swapFirstLast([10])); // [10]

function swapFirstLast(arr) {
    let newArr = [...arr];
    let temp = newArr[0];
    newArr[0] = newArr[newArr.length - 1];
    newArr[newArr.length - 1] = temp;
    return newArr;
}
console.log(swapFirstLast([1, 2, 3, 4, 5]));
console.log(swapFirstLast(["a", "b", "c"]));
console.log(swapFirstLast([10]));