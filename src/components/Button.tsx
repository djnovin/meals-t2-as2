import type { ComponentProps} from 'react'

const Button = (props: ComponentProps<'button'>) => {
  const { ...rest } = props
  return (
    <button {...rest}>{props.children}</button>
  )
}

export default Button