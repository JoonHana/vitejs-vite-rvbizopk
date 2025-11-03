// -------------------------------------------
// 🥉 LEVEL 1 — 기초 감각 익히기
// 개념 연습용: map / filter / find / includes 중심
// -------------------------------------------

// 1. 짝수만 필터링하기

// // 결과: [10, 14]
// → filter()로 짝수만 추출하세요.
// const numbers = [3, 7, 10, 14, 21, 25];
// const num = numbers.filter((a) => a % 2 === 0);
// console.log(num);

// --------------------------------
// 2. 모든 이름을 대문자로 바꾸기

// // 결과: ["SOYEON", "MINJI", "YUNA"]
// → map()으로 변환하세요.
// const names = ['soyeon', 'minji', 'yuna'];
// console.log(names.map((i) => i.toUpperCase()));
// --------------------------------
// 3. 점수가 80 이상인 학생 찾기

// // 결과: { name: "B", score: 92 }
// → find()로 첫 번째 고득점자를 찾으세요.
// const scores = [
//   { name: 'A', score: 77 },
//   { name: 'B', score: 92 },
//   { name: 'C', score: 85 },
// ];

// function Highscores(High) {
//   return High.score > 80;
// }
// console.log(scores.find(Highscores));

// --------------------------------
// 4. 특정 값이 포함되어 있는지 확인

// // "banana"가 포함되어 있으면 true 반환
// → includes() 사용.
// const fruits = ['apple', 'banana', 'kiwi'];

// const fr = fruits.includes('banana');
// console.log(fr);
// --------------------------------
// 5. 문자열 길이 배열 만들기

// // 결과: [2, 5, 5]
// → map()으로 각 단어 길이 배열을 만들어보세요.
// const words = ['hi', 'hello', 'study'];
// const wordlen = words.map((words) => words.length);
// console.log(wordlen);
// -------------------------------------------
// 🥈 LEVEL 2 — 데이터 가공 & 누적 로직
// reduce / some / every / sort / 객체 변환 연습
// -------------------------------------------

// 6. 점수 합계 구하기

// // 결과: 100
// → reduce()로 합계를 구하세요.
// const arr = [10, 20, 30, 40];
// const sumarr = arr.reduce((i, j) => i + j);
// console.log(sumarr);
// --------------------------------
// 7. 모든 점수가 60점 이상인지 확인하기

// // 결과: false
// → every() 사용.
// const scores = [70, 80, 90, 50];
// const score = scores.every((i) => i >= 60);
// console.log(score);
// --------------------------------
// 8. 상품 가격순으로 정렬하기

// // 결과: [{B}, {A}, {C}]
// → sort()로 오름차순 정렬.
// const products = [
//   { name: 'A', price: 1200 },
//   { name: 'B', price: 800 },
//   { name: 'C', price: 1500 },
// ];
// products.sort((a, b) => a.price - b.price);

// console.log(products.map((i) => i.name));
// --------------------------------
// 9. 이름이 3글자 이상인 학생만 추출

// // 결과: ["리링", "소연", "철수", "유나"]
// → filter()로 조건 처리.
// const users = ['리링', '소연', '철수', '유나', '김'];
// const user = users.filter((i) => i.length >= 2);
// console.log(user);
// --------------------------------
// 10. 배열을 객체로 변환하기

// // 결과: { name: "soyeon", age: 28 }
// → Object.fromEntries() 활용.
// const entries = [
//   ['name', 'soyeon'],
//   ['age', 28],
// ];
// const ab = Object.fromEntries(entries);
// console.log(ab);
// -------------------------------------------
// 🥇 LEVEL 3 — 실전 응용형
// 배열+객체 조합, reduce 체이닝, 데이터 변환 설계력
// -------------------------------------------

// 11. 장바구니 총액 계산

// // 결과: 1500*3 + 5000 = 9500
// → reduce()로 총합을 구하세요.
// const cart = [
//   { item: '홍삼스틱', price: 1500, qty: 3 },
//   { item: '홍삼정', price: 5000, qty: 1 },
// ];
// const car = cart.reduce((a, b) => a.price * a.qty + b.price * b.qty);
// console.log(car);
// --------------------------------
// 12. 학생 평균 점수 계산하기

// // 결과: { Kim: 90, Lee: 68.3 }
// → map + reduce + Object.fromEntries() 조합.
// const students = [
//   { name: 'Kim', scores: [80, 90, 100] },
//   { name: 'Lee', scores: [70, 60, 75] },
// ];
// const result = Object.fromEntries(
//   students.map(({ name, scores }) => {
//     const avg = scores.reduce((sum, s) => sum + s, 0) / scores.length;
//     return [name, Math.round(avg * 10) / 10]; // 소수점 한 자리 반올림
//   })
// );
// console.log(result);
// --------------------------------
// 13. 객체 키 이름만 배열로 추출

// // 결과: ["name", "age", "job"]
// → Object.keys() 사용.
// const person = { name: '소연', age: 28, job: '개발자' };
// const pp = Object.keys(person);
// console.log(pp);
// --------------------------------
// 14. 데이터 정제: null 값 제거하기

// // 결과: [10, 25, 30]
// → filter(Boolean) 또는 조건식으로 처리.
// const data = [10, null, 25, undefined, 30, null];
// const dd = data.filter(Boolean);
// console.log(dd);
// --------------------------------
// 15. 복합 로직 — 체이닝 실전

// // 20세 이상 중 score 평균 구하기 → 82.5
// → filter → map → reduce 체이닝으로 구현.
const users = [
  { name: 'A', age: 25, score: 80 },
  { name: 'B', age: 19, score: 90 },
  { name: 'C', age: 30, score: 85 },
];

const user = users.filter((a) => a.age >= 20);
const qq = user.map((a) => a.score);
const pp = qq.reduce((sum, s) => sum + s, 0) / qq.length;
console.log(pp);
