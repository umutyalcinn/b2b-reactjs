import Header from "./components/Header";

const Site = (props: any) => {

    return <div>
        <Header/>
        {props.children}
    </div>
}

export default Site;
