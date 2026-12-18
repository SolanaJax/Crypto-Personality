const Icon = ({ name }) => (
  <span className='icon' style={{ '--icon': `url(/icons/${ name }.svg)` }} aria-hidden='true' />
)

export default Icon
