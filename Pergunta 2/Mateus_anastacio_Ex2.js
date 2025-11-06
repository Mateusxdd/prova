function classificarArray(arr) {
    if (arr.length === 0) {
      return "Outros";
    }
  

    if (arr.some(num => num === 0)) {
      return "Outros";
    }
  

    if (arr.every(num => num > 0)) {
      return "Só Positivos";
    }
  

    if (arr.every(num => num < 0)) {
      return "Só Negativos";
    }
  
    return "Outros";
  }
  