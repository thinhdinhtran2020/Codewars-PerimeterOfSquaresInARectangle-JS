function perimeter(n) {
    if (n === 0) {
      return 4;
    }
  
    n += 2;
    let sum = 0;
    let fib = [];
  
    const fibonacci = n => {
      for (let i = 0; i < n; i++) {
        if (i <= 1) fib.push(i);
        else fib.push(fib[i - 1] + fib[i - 2]);
      }
    }
    
    fibonacci(n);
    fib.forEach(x => { sum += x; });
    return sum * 4;
}
