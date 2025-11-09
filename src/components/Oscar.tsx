import type { ReactNode } from 'react';
type OscarProps = {
  children: ReactNode;
}


export const Oscar = (props:  OscarProps) => {
    return (
        <div>
            <h2>{props.children}</h2>
        </div>
    )
}