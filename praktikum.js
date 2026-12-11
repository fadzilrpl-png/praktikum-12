let nilai = [
    [80, 75, 90],
    [85, 90, 95],
    [70, 80, 85],
    [88, 92, 90]
];

let mapel = ['MTK', 'IPA', 'PBO'];

for (let k = 0; k < nilai[0].length; k++) {
    let total = 0;

    for (let b = 0; b < nilai.length; b++) {
        total = total + nilai[b][k];
    }

    let rata = total / nilai.length;

    console.log(
        'Rata-rata ' + mapel[k] + ': ' + rata.toFixed(2)
    );
}