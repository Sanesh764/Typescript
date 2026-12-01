import type {PropsWithChildren,ReactNode} from "react";

interface CardProps extends PropsWithChildren{
    title:string;
    footer?:ReactNode
}
export function Card({title,children,footer}:CardProps){
    return(
        <section>
            <h2>{title}
                <div>{children}</div>
                {footer && <footer>{footer}</footer>}
            </h2>
        </section>
    )
}