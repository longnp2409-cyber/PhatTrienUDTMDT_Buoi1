// Tìm kiếm Exercise theo số bài hoặc nội dung.
const search = document.querySelector('#search');
const exercises = [...document.querySelectorAll('.exercise')];
const result = document.querySelector('#resultcount');
function normalize(text) { return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); }
if (search) search.addEventListener('input', function () {
    const keyword = normalize(search.value.trim());
    let count = 0;
    exercises.forEach(function (exercise) {
        const match = normalize(exercise.textContent).includes(keyword);
        exercise.hidden = !match;
        if (match) count++;
    });
    document.querySelectorAll('.group').forEach(function (group) {
        group.hidden = !group.querySelector('.exercise:not([hidden])');
    });
    result.textContent = count ? count + ' bài thực hành' : 'Không tìm thấy bài phù hợp.';
});
