// A shop counter seen just below eye level. Each object and its accessible button share one target.
function counter() {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(35, 1, 0.05, 30)
  lightScene(scene)
  const solid = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })
  const glazes = ['#ffe9b3', '#9ee1be', '#ffb9aa']
  const bases = glazes.map((color, i) => {
    const k = new Kit()
    k.cyl(0, -0.18, 0, 0.66, 0.72, 0.18, '#73423c', { seg: 36 })
    k.cyl(0, -0.04, 0, 0.715, 0.73, 0.11, '#fac986', { seg: 36 })
    k.cyl(0, 0.067, 0, 0.731, 0.717, 0.065, color, { seg: 36 })
    k.cyl(0, 0.132, 0, 0.59, 0.63, 0.009, '#fff6dd', { seg: 36 })
    k.cyl(0, 0.142, 0, 0.31, 0.31, 0.005, '#e1c793', { seg: 24 })
    return k.mesh(solid)
  })
  const figures = [0, 1, 2].map((_, i) => {
    const unit = new T.Group()
    unit.position.x = (i - 1) * 1.76
    const pad = bases[0].clone()
    unit.add(pad)
    const obj = new T.Group()
    unit.add(obj)
    scene.add(unit)
    return { unit, pad, obj }
  })
  function set(words) {
    for (const [i, w] of words.entries()) {
      const { obj } = figures[i]
      obj.clear()
      const {
        size: { w: width, h, d },
        geometry,
      } = buildThing(w, CITY_STOCK)
      const mesh = new T.Mesh(geometry, solid)
      mesh.scale.setScalar(1.09 / Math.max(0.01, h, width, d))
      obj.add(mesh)
    }
  }
  function paint(renderer, quiz, time) {
    const { wrong, selected } = quiz,
      W = innerWidth,
      H = innerHeight
    const wide = W > H && H <= 510,
      low = H < 630
    const hh = wide ? H * 0.44 : Math.min(W * 0.53, H * 0.36)
    const boxW = Math.min(W * 0.98, Math.round(hh * 2.39))
    const center = wide ? 0.407 * W : W * 0.5
    const bottom = wide ? 0.07 * H : Math.max(low ? 78 : 95, H * 0.132)
    const boxH = boxW / 2.39

    renderer.setViewport(center - boxW / 2, bottom, boxW, boxH)
    const old = renderer.autoClear
    renderer.autoClear = false
    renderer.clearDepth()
    camera.aspect = boxW / boxH
    camera.updateProjectionMatrix()
    camera.position.set(0, 1.94, 3.54)
    camera.lookAt(0, 0.61, 0)
    for (let i = 0; i < 3; i++) {
      const { pad, obj, unit } = figures[i]
      const chosen = selected === i
      pad.geometry = bases[chosen ? 1 : wrong.includes(i) ? 2 : 0].geometry
      obj.position.y = 0.155 + (chosen ? 0.17 : 0.016) * (time ? 1 + 0.38 * Math.cos(time * 4) : 1)
      obj.rotation.y = 0.18 + (time ? Math.sin(time * 1.41 + i * 0.8) * 0.21 : 0)
      const el = document.querySelector('#cw [data-city="find-' + i + '"]')
      if (el) {
        const w = boxW * 0.305
        el.style.cssText =
          'width:' +
          w +
          'px;height:' +
          boxH +
          'px;left:' +
          (center + unit.position.x * boxW * 0.179 - w / 2) +
          'px;bottom:' +
          bottom +
          'px'
      }
    }
    renderer.render(scene, camera)
    renderer.autoClear = old
    renderer.setViewport(0, 0, W, H)
  }
  return { set, paint }
}
