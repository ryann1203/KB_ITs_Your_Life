// 1. 0 ~ n-1 까지 모든 숫자를 출력하는 콜백 함수를 작성하시오.
function repeat(n, f) {
  for (var i = 0; i < n; i++) {
    f(i);
  }
}

// 콜백 함수 정의 - logAll
var logAll = function (i) {
  console.log(i);
};

repeat(10, logAll);
