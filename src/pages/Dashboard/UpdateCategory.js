import { useNavigate, useParams } from "react-router-dom"
import { Axios } from "../../API/Axios"
import { useEffect, useState } from "react";
import { GETCAT, UPDATECAT } from "../../API/Api";

export default function UpdateCategory() {

    let { id } = useParams()
    let [title, setTitle] = useState("")
    let [image, setImage] = useState("")

    let nav = useNavigate();

    useEffect(() => {
        Axios.get(`${GETCAT}${id}`)
        .then((data) => {
            setTitle(data.data.title)
            setImage(data.data.image)
        })
    }, [])


    async function handleSubmit(e) {

        e.preventDefault()

        let form = new FormData()
        form.append("title", title)
        form.append("image", image)

        try {
            let res = await Axios.post(`${UPDATECAT}${id}`, form)
            window.location.pathname = "/dashbaord/category"
        }catch(err) {
            console.log(err)
        }

    }

    function handleChange(e) {
        setTitle(e.target.value)
    }


    return (
        <div className="add-user">
    <div className="add-user-card">
        <div className="add-user-header">
            <h2 className="add-user-title">Add User</h2>
            <span className="add-user-subtitle">
                Fill the following information to create new Category.
            </span>
        </div>

        <form className="add-user-form" 
        onSubmit={(e) => handleSubmit(e)}
        >

            <div className="form-group">
                <label htmlFor="title" className="form-label">Title</label>
                <input
                    id="title"
                    type="text"
                    name="title"
                    className="form-input"
                    value={title || ""}
                    onChange={(e) => handleChange(e)}
                    placeholder="Enter Category Title"
                />
            </div>

            <div className="form-group">
                <label htmlFor="image" className="form-label">Image</label>
                <input
                    id="image"
                    type="file"
                    name="image"
                    className="form-input"
                    onChange={(e) => setImage(e.target.files.item(0))}
                    placeholder="Enter Category Image"
                />
            </div>



            <button disabled={title.length > 1 ? false : true} type="submit" className="form-button">
                Add Category
            </button>
        </form>
    </div>
</div>
    )
}