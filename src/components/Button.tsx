type ButtonProps =
    | {
        variant: "primary";
        children: string;
        onClick?: () => void;
    }
    | {
        variant: "danger";
        children: string;
        confirmMessage: string;
        onClick?: () => void;
    };

export default function Button(props: ButtonProps) {
    const handleClick = () => {
        if (props.variant === "danger") {
            const ok = confirm(props.confirmMessage);
            if (!ok) return;
        }

        props.onClick?.();
    };

    return (
        <button className={`btn ${props.variant}`} onClick={handleClick}>
            {props.children}
        </button>
    );
}