// 5. 숫자 + 문자열 출력

function repeat(n, f) {
  for (var i = 0; i < n; i++) {
    f(i);
  }
}

var logIndex = function (i) {
  console.log('index: ', i);
};

repeat(3, logIndex);
