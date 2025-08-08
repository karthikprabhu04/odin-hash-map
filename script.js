class HashMap {
  constructor(capacity = 16, loadFactor = 0.75) {
    this.buckets = new Array(capacity);
    this.capacity = capacity;
    this.loadFactor = loadFactor;
    this.count = 0;
  }

  hash(key) {
    let hashCode = 0;

    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % 16;
    }

    return hashCode;
  }

  set(key, value) {
    if (!this.has(key) && ((this.count + 1) > (this.loadFactor * this.capacity))) {
      this.resize();
    }
    
    const index = this.hash(key);

    if (!this.buckets[index]) {
      this.buckets[index] = [];
    }

    for (let i = 0; i < this.buckets[index].length; i++) {
      if (this.buckets[index][i][0] === key) {
        this.buckets[index][i][1] = value;
        return;
      }
    }

    this.buckets[index].push([key, value]);
    this.count++;
  }

  resize() {
    const oldBuckets = this.buckets;
    this.capacity *= 2;
    this.buckets = new Array(this.capacity);
    this.count = 0;

    for (let bucket of oldBuckets) {
      if (bucket) {
        for (const [key, value] of bucket) {
          this.set(key, value);
        }
      }
    }
  }

  get(key) {
    const index = this.hash(key);
    if (!this.buckets[index]) return null;

    for (let i = 0; i < this.buckets[index].length; i++) {
      if (this.buckets[index][i][0] === key) {
        return this.buckets[index][i][1];
      }
    
    }
    return null;
  }

  has(key) {
    return this.get(key) !== null;
  }

  remove(key) {
    const index = this.hash(key);
    if (!this.buckets) return false;

    for (let i = 0; i < this.buckets[index].length; i++) {
      if (this.buckets[index][i][0] === key) {
        this.buckets[index].splice(i, 1);
        this.count--;
        return true;
      }
    
    return false;
    }
  }

  length() {
    return this.count;
  }

  clear() {
    this.buckets = new HashMap(this.capacity, this.loadFactor);
    this.count = 0;
  }

  keys() {
    const keysArray = [];
    for (let bucket of this.buckets) {
      if (bucket) {
        for (let [key] of bucket) {
          keysArray.push(key);
        }
      }
    }
    return keysArray;
  }
  
  values() {
    const valuesArray = [];
    for (let bucket of this.buckets) {
      if (bucket) {
        for (let [, value] of bucket) {
          valuesArray.push(value);
        }
      }
    }
    return valuesArray;
  }

  entries() {
    const entriesArray = [];
    for (let bucket of this.buckets) {
      if (bucket) {
        for (let pair of bucket) {
          entriesArray.push(pair);
        }
      }
    }
    return entriesArray;
  }

}

// Testing

 const test = new HashMap();

 test.set('apple', 'red')
 test.set('banana', 'yellow')
 test.set('carrot', 'orange')
 test.set('dog', 'brown')
 test.set('elephant', 'gray')
 test.set('frog', 'green')
 test.set('grape', 'purple')
 test.set('hat', 'black')
 test.set('ice cream', 'white')
 test.set('jacket', 'blue')
 test.set('kite', 'pink')
 test.set('lion', 'golden')

 test.set('lion', 'other')

 test.set('moon', 'silver')
  test.set('moon', 'silver')

  test.get('apple')
  test.has('banana')
  test.remove('carrot')
  test.length()
  test.keys()
  test.values()
  test.entries()
  test.clear()


 console.log(test)