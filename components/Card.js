import Icon from '@/components/Icon'

const Card = ({ title, icon, value }) => {
  const body = Array.isArray(value)
    ? (
      <ul className='list-disc space-y-2 pl-5'>
        {value.map((item) => <li key={item}>{item}</li>)}
      </ul>
    )
    : <p>{value}</p>

  return (
    <section className='rounded-3xl border-2 border-line p-6'>
      <h3 className='mb-3 flex items-center gap-3 text-lg font-bold text-accent'>
        <span className='flex h-9 w-9 items-center justify-center rounded-full bg-accent text-bg'>
          <Icon name={icon} />
        </span>
        {title}
      </h3>
      {body}
    </section>
  )
}

export default Card
