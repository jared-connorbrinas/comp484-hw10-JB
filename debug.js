// HW10: intentional diagnostics, isolated from normal gameplay.
$(function () {
  $('#debug-info').click(function () { console.info('Gengar INFO: pet ready', pet_info.name); });
  $('#debug-warn').click(function () { console.warn('Gengar WARNING: simulated low energy'); });
  $('#debug-error').click(function () { console.error('Gengar ERROR: simulated invalid statistic'); });
  $('#debug-table').click(function () {
    console.table([{ stat: 'Weight', value: pet_info.weight },
      { stat: 'Happiness', value: pet_info.happiness },
      { stat: 'Energy', value: pet_info.energy }]);
  });
  $('#debug-group').click(function () {
    console.group('Gengar action report');
    console.log('Name:', pet_info.name);
    console.log('Happiness:', pet_info.happiness);
    console.groupEnd();
  });
  $('#debug-custom').click(function () {
    console.log('%cGengar ghost mode!', 'color: #b77aff; font-size: 20px; font-weight: bold;');
  });
  // Request a nonexistent image from the local HTTP server.
  $('#debug-missing').click(function () {
    const missing = new Image();
    missing.src = 'missing-gengar-sprite.png';
  });
  // Deliberately uncaught so Chrome reports a real TypeError.
  $('#debug-type').click(function () {
    const missingPet = undefined;
    console.log(missingPet.name);
  });
  // Intentionally block one click handler for 300 ms for the violation demo.
  $('#debug-slow').click(function () {
    const start = performance.now();
    while (performance.now() - start < 300) { /* intentional demo */ }
  });
  $('#debug-bug').click(testHappinessBug);
});

function testHappinessBug() {
  const before = pet_info.happiness;
  const treatBonus = 10;
  // Intentional bug: set a breakpoint on the next line, then change - to +.
  pet_info.happiness = before + treatBonus;
  checkAndUpdatePetInfoInHtml();
  $('#debug-status').text('Happiness: ' + before + ' → ' + pet_info.happiness + ' (expected an increase of 10, capped at 100).');
  console.log('Gengar bug test:', before, pet_info.happiness);
}
