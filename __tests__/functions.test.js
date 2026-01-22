const { sumArray, countWords, findMax, isDivisible } = require("../js/main");

describe("sumArray", () => {

  it("sum positive numbers", () => {
    expect(sumArray([1, 2, 3, 4, 5])).toBe(15);
  });

  it('sum negative numbers', () => {
    expect (sumArray([-1,-2,-3,-4,-5])).toBe(-15);
  });

  it("empy array, returns 0", () => {
    expect(sumArray([])).toBe(0);
  });

  it("sum that includes a 0", () => {
    expect(sumArray([0,2,3,4,0])).toBe(9);
  });

});



describe("countWords", () => {

    it('should count normal text', () => {
        expect(countWords("hola munda")).toBe(2);
    });

    it('with spaces in the beggining and end', () => {
        expect(countWords(  "hola mundo  ")).toBe(2);
    });

    it('empy array, returns 0', () => {
        expect(countWords()).toBe(0);
    });

    it('consecutive spaces between words', () => {
        expect(countWords( "hola   Mundo esto   es  una   prueba")).toBe(6);
    });
});



describe('returns biggest numbers, findMax', () => {

    it('positive numbers', () => {
        expect(findMax([2,6,18,1])).toBe(18);
    });

    it('negative numbers', () => {
        expect(findMax([-1,-4,-8])).toBe(-1);
    });

    it('empty array, retuns 0', () =>{
        expect(findMax([])).toBeNull();
    });

    it('all umbers are the same', () => {
        expect(findMax([3,3,3,3])).toBe(3);
    });
});



describe('isDivisible', () => {

    it('should be divisible', () => {
        expect(isDivisible(4,2)).toBe(true);
    });

    it('no divisible', () => {
        expect(isDivisible(5,2)).toBe(false);
    });

    it("divisor 0 returns error", () => {
        expect(isDivisible(10, 0)).toBe("No se puede dividir entre cero");
      });
    
      it("negatives", () => {
        expect(isDivisible(-10, 2)).toBe(true);
      });
});


