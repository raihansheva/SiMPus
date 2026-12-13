import type { SVGAttributes } from "react";

export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
        <img
            src="/images/simpus-logo.png"
            alt="Logo SiMPus"
            className="w-28"
        />
    );
}
