import TodoPage from "../../../commons/todoPage/todoPage";

interface Props {
    itemName: string;
}

const ItemName: React.FC<Props> = ({ itemName }) => {
    return (
        <>
            <TodoPage />
            {itemName}
        </>
    )
}

export default ItemName;