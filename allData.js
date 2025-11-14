// Generates 100 flashcards per subject with simple templates.
export function generateQuestions(subject) {
  const out = []
  for (let i = 1; i <= 100; i++) {
    let eq = '', def = '', hint = ''
    switch (subject) {
      case 'Maths':
        eq = `Q${i}: Simplify expression ${i}x + ${i}x`
        def = `A${i}: ${2*i}x — combine like terms.`
        hint = 'Add coefficients.'
        break
      case 'English':
        eq = `Q${i}: Define literary term ${i}`
        def = `A${i}: Definition of literary term ${i} (sample).`
        hint = 'Think about literary devices.'
        break
      case 'AQA Chemistry':
        eq = `Q${i}: State a chemistry fact ${i}`
        def = `A${i}: Chemistry fact ${i}.`
        hint = 'Periodic table / reactions.'
        break
      case 'AQA Physics':
        eq = `Q${i}: State a physics equation ${i}`
        def = `A${i}: Physics idea or equation ${i}.`
        hint = 'Think forces, energy, waves.'
        break
      case 'AQA Biology':
        eq = `Q${i}: State a biology fact ${i}`
        def = `A${i}: Biology fact ${i}.`
        hint = 'Cells, organs, systems.'
        break
      case 'Computer Science':
        eq = `Q${i}: Define CS term ${i}`
        def = `A${i}: CS term ${i} definition.`
        hint = 'Algorithms, data structures.'
        break
      case 'History':
        eq = `Q${i}: What happened in year ${1800 + i}?`
        def = `A${i}: Brief event summary for year ${1800 + i}.`
        hint = 'Consider major world events.'
        break
      case 'Geography':
        eq = `Q${i}: Define geographic term ${i}`
        def = `A${i}: Geography definition ${i}.`
        hint = 'Physical or human geography.'
        break
      case 'Spanish':
        eq = `Q${i}: Translate to Spanish: 'example ${i}'`
        def = `A${i}: 'ejemplo ${i}'`
        hint = 'Basic vocabulary.'
        break
      case 'French':
        eq = `Q${i}: Translate to French: 'example ${i}'`
        def = `A${i}: 'exemple ${i}'`
        hint = 'Basic vocabulary.'
        break
      case 'Art':
        eq = `Q${i}: Name an art technique ${i}`
        def = `A${i}: Technique ${i} description.`
        hint = 'Drawing, painting, sculpture.'
        break
      default:
        eq = `Q${i}: General question ${i}`
        def = `A${i}: General answer ${i}`
        hint = ''
    }
    out.push({ eq, def, hint })
  }
  return out
}
