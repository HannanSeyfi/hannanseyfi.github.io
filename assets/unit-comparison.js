(() => {
  // Test U, selected fictional items. Each pair is [small-unit median, large-unit median]
  // in the original requested units, in the same order as the models below.
  const models = ['Qwen3-1.7B', 'Qwen3-4B', 'Qwen3-14B', 'Qwen3-32B'];
  const quantities = {
    Length: {
      small: 'metres', large: 'kilometres', symbol: 'km', factor: 1000, comparison: 'as long',
      items: [
        { name: 'Selvar River',
          off: [[1200, 100], [1000, 10], [12000, 45], [12000, 120]],
          on:  [[100000, 90], [6500, 135], [15000, 30], [20000, 100]] },
        { name: 'Road from Ardel to Morvik',
          off: [[215, 160], [145000, 350], [12000, 150], [120000, 162]],
          on:  [[175000, 525], [1250000, 700], [87500, 160], [150000, 475]] },
        { name: 'Coastline of Tarnu',
          off: [[3500, 10], [15000, 15], [10000, 40], [3750, 15]],
          on:  [[10000, 10], [15000, 15], [10000, 50], [7500, 50]] }
      ]
    },
    Weight: {
      small: 'kilograms', large: 'tonnes', symbol: 't', factor: 1000, comparison: 'as heavy',
      items: [
        { name: 'Bronze statue in Varzan',
          off: [[100, 10], [3500, 10], [5000, 10], [2500, 5]],
          on:  [[175, 12], [1500, 10], [1500, 10], [1500, 6.5]] },
        { name: 'Bell of Belvas',
          off: [[1000, 13.5], [13602, 13.5], [10000, 15], [13600, 13.5]],
          on:  [[1250, 10], [13950, 14], [5000, 10], [13500, 15]] },
        { name: 'Fishing boat Nerila',
          off: [[1500, 3], [10000, 150], [25000, 25], [15000, 125]],
          on:  [[500, 5], [17500, 20], [11000, 25], [40000, 30]] }
      ]
    },
    Height: {
      small: 'centimetres', large: 'metres', symbol: 'm', factor: 100, comparison: 'as tall',
      items: [
        { name: 'Clock tower of Belvas',
          off: [[1000, 13.5], [9600, 96], [3250, 40], [10250, 50]],
          on:  [[1350, 67.5], [3750, 50], [3750, 40], [4000, 50]] },
        { name: 'Bronze statue in Varzan',
          off: [[250, 3.5], [300, 5], [250, 7.5], [250, 10]],
          on:  [[325, 4.5], [300, 5], [300, 5], [400, 5]] },
        { name: 'Lighthouse of Morvik',
          off: [[15000, 150], [5500, 50], [25000, 25], [3000, 30]],
          on:  [[13500, 110], [10000, 104], [2850, 37.5], [3150, 35]] }
      ]
    },
    Area: {
      small: 'square metres', large: 'hectares', symbol: 'ha', factor: 10000, comparison: 'the area',
      items: [
        { name: 'Central park of Varzan',
          off: [[100000, 10], [10000, 10], [5000, 5], [100000, 13.5]],
          on:  [[32500, 10], [196000, 7.5], [10000, 10], [50000, 22.5]] },
        { name: 'Lake Sivan',
          off: [[2750000, 1500], [450000000, 22000], [1000000, 15], [1000000, 50]],
          on:  [[100000000, 1400], [775000000, 23500], [400000000, 9000], [6250000, 150]] },
        { name: 'Karlo farm',
          off: [[75000, 20], [10000, 100], [50000, 50], [50000, 50]],
          on:  [[12500, 32.5], [175000, 100], [50000, 50], [100000, 50]] }
      ]
    },
    Volume: {
      small: 'litres', large: 'cubic metres', symbol: 'm³', factor: 1000, comparison: 'the volume',
      items: [
        { name: 'Water tank at Karlo farm',
          off: [[3000, 15000], [10000, 2000], [5000000, 500000], [10000, 500]],
          on:  [[10000, 75], [12500, 75], [20000, 100], [12500, 50]] },
        { name: 'Swimming pool in Belvas',
          off: [[30000, 25000], [70000, 3000], [250000, 500000], [250000, 250]],
          on:  [[31425, 338], [125000, 1000], [300000, 300], [337500, 500]] },
        { name: 'Fuel tank of the Morvik ferry',
          off: [[1000, 1000], [1200, 1000], [150000, 1500], [87500, 150]],
          on:  [[10000, 325], [15000, 550], [90000, 1200], [100000, 175]] }
      ]
    }
  };

  const controls = document.querySelector('.unit-controls');
  const model = document.querySelector('#unit-model');
  const quantity = document.querySelector('#unit-quantity');
  const examples = document.querySelector('.unit-examples');
  const template = document.querySelector('#unit-example');
  for (const name of models) model.add(new Option(name, name));
  for (const name of Object.keys(quantities)) quantity.add(new Option(name, name));
  model.value = 'Qwen3-32B';

  const number = new Intl.NumberFormat('en-GB', {maximumFractionDigits: 4});
  const multiplier = new Intl.NumberFormat('en-GB', {maximumFractionDigits: 2});
  function render() {
    const data = quantities[quantity.value];
    const mode = controls.querySelector('input:checked').value;
    // Reuse each row so its bars transition between selections.
    if (examples.children.length !== data.items.length) {
      examples.replaceChildren(...data.items.map(() => template.content.cloneNode(true)));
    }
    data.items.forEach((item, index) => {
      const [small, top] = item[mode][model.selectedIndex];
      const bottom = small / data.factor;
      const row = examples.children[index];
      row.querySelector('h4').textContent = item.name;
      const ratio = top / bottom;
      // Keep near-equal estimates distinct from exact agreement.
      const format = ratio !== 1 && Math.abs(ratio - 1) < 0.005 ? number : multiplier;
      row.querySelector('strong').textContent = format.format(ratio) + '×';
      row.querySelector('.unit-ratio span').textContent = top === bottom ? 'same estimate' : data.comparison;
      row.querySelectorAll('dl div').forEach((bar, i) => {
        const value = i === 0 ? top : bottom;
        bar.style.setProperty('--share', value / Math.max(top, bottom));
        bar.querySelector('dt').textContent = 'Asked in ' + (i === 0 ? data.large : data.small);
        bar.querySelector('dd').textContent = number.format(value) + ' ' + data.symbol;
      });
    });
  }
  render();
  controls.hidden = false;
  controls.addEventListener('change', render);
})();
