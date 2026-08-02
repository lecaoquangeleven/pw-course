// Khai báo chiều cao 
const height = 168 ;

// Tính số lẻ chiều cao 
const solechieucao = height % 100 ;
console.log ( " Số lẻ chiều cao là : " + solechieucao ) ;

// Tính cân nặng lý tưởng 
const idealWeight = solechieucao * 9 / 10 ;
console.log ( " Cân nặng lý tưởng là : " + idealWeight ) ;

// Mức cân tối đa
const maxWeight = solechieucao ;
console.log ( " Mức cân tối đa là : " + maxWeight ) ;

// Mức cân Tối thiểu
const minWeight = solechieucao * 8 / 10 ;
console.log ( " Mức cân tối thiểu là : " + minWeight ) ;


// In tất cả ra 1 dòng
console.log ( " Số lẻ chiều cao là : " + solechieucao + " ; Cân nặng lý tưởng là : " + idealWeight + " ; Mức cân tối đa là : " + maxWeight + " ; Mức cân Tối thiểu là : " + minWeight ) ;