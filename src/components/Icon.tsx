const paths = {
  back: '/assets/95f76.svg',
  check: '/assets/8c4bb.svg',
  'check-dark': '/assets/8c639.svg',
  info: '/assets/a0a3d.svg',
  close: '/assets/4f3f8.svg',
  down: '/assets/66697.svg',
}

export function Icon({ name }: { name: keyof typeof paths }) {
  return <img className="icon" src={paths[name]} alt="" aria-hidden="true" />
}
