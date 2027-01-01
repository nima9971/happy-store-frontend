import { useEffect, useRef, useState } from "react"
import { CAT, PRO, UPDATEPRO } from "../../API/Api"
import { Axios } from "../../API/Axios"
import { useNavigate, useParams } from "react-router-dom"
import upImage from "../../Assets/images/upload.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faXmark } from "@fortawesome/free-solid-svg-icons";


export default function UpdateProduct() {

    let { id } = useParams()

    let upload = useRef()

    let progressRef = useRef([])

    let ids = useRef([])

    let [image, setImage] = useState([])

    let [removeServerImage, setRemoveServerImage] = useState([])
    let [ServerImage, setServerImage] = useState([])
    let [serverImageId, setServerImageId] = useState([])

    let nav = useNavigate()

    let [Data, setData] = useState({
        category: "Select option",
        title: "",
        description: "",
        price: "",
        discount: "",
        About: "",
        stock: 0
    })

    let [category, setCategory] = useState([])

    useEffect(() => {
        Axios.get(`${PRO}/${id}`)
        .then(data => {setData(data.data[0])
                      setServerImage(data.data[0].images)}
    )
    }, [])


    useEffect(() => {
        Axios.get(`${CAT}`)
        .then(data => setCategory(data.data))
    }, [])
    

    let showCat = category.map((cat, key) => <option key={key} value={cat.id}>{cat.title}</option>)


    async function handleSubmit(e) {
        e.preventDefault()

        try {
            let res = await Axios.post(`${UPDATEPRO}${id}`, Data)
            .then(() => nav("/dashboard/products"))
        }catch(err) {
            console.log(err)
        }

        for(let i = 0; serverImageId.length > i; i++) {

            try {
            let res = await Axios.delete(`product-img/${serverImageId[i]}`)
        }catch(err) {
            console.log(err)
        }

        }
    }


    function handleChange(e) {
        setData({...Data, [e.target.name]: e.target.value})
    }
    
    async function handleUploadImage() {
        upload.current.click()
    }

    let j = useRef(-1)

    async function handleImages(e) {
        setImage((prev) => [...prev, ...e.target.files])
        let images = e.target.files
        for(let i = 0; images.length > i; i++) {
            j.current++
            let formImages = new FormData()
            formImages.append("image",images[i])
            formImages.append("product_id", id)

            let res = await Axios.post(`/product-img/add`, formImages, {
                onUploadProgress: (ProgressEvent) => {
                    let {total, loaded} = ProgressEvent

                    let percent = Math.floor((loaded * 100) / total)

                    progressRef.current[j.current].style.width = `${percent}%`
                    progressRef.current[j.current].setAttribute("percent", `${percent}`)
                }
            })

            ids.current[j.current] = res.data.id

        }
        }
    

    
    async function handleDelete(index, image) {

        let findId = ids.current[index]
        setImage((prev) => prev.filter((img) => img !== image))
        ids.current = ids.current.filter((id) => id !== findId)
        --j.current

        try {
            let res = await Axios.delete(`product-img/${findId}`)
        }catch(err) {
            console.log(err)
        }
        
    }



    async function handleImageServer(id) {

        setRemoveServerImage((prev => [...prev, id]))
        setServerImage((prev) => prev.filter((img) => img.id !== id))
        setServerImageId((prev) => [...prev, id])
        

    }


    let displayImages = image.map((img, index) => (
  <div className="upload-item" key={`${img.name}-${index}`}>
    <div className="upload-file-info">
      <img
        src={img.image}
        alt="images"
        className="upload-preview"
      />

      <div className="upload-file-size">
        Image size: {(img.size / (1024 * 1024)).toFixed(2)} MB
      </div>
    </div>

    <div className="upload-progress">
      <span
      ref={(e) => progressRef.current[index] = e}
        className="upload-progress__fill"
      />
    </div>
    

     <span onClick={() => handleDelete(index, img)} className="upload-delete">
  <FontAwesomeIcon icon={faXmark} className="delete-icon" />
  <span className="delete-spinner"></span>
  <FontAwesomeIcon icon={faCheck} className="delete-check" />
  <span className="delete-firework">✦</span>
 </span>
  </div>
 ));


 let displayServerImages = ServerImage.map((img, index) => (
  <div className="upload-item" key={`${img.id}-${index}`}>
    <div className="upload-file-info">
      <img
        src={img.image}
        alt="images"
        className="upload-preview"
      />
      </div>
     <span onClick={() => handleImageServer(img.id)} className="upload-delete">
  <FontAwesomeIcon icon={faXmark} className="delete-icon" />
  <span className="delete-spinner"></span>
  <FontAwesomeIcon icon={faCheck} className="delete-check" />
  <span className="delete-firework">✦</span>
 </span>
  </div>
 ));

    return (

        <div className="add-user">
    <div className="add-user-card">
        <div className="add-user-header">
            <h2 className="add-user-title">Update Product</h2>
            <span className="add-user-subtitle">
                Fill the following information to Update Product.
            </span>
        </div>

        <form className="add-user-form" 
        onSubmit={(e) => handleSubmit(e)}
        >

            <div className="form-group">
                <label htmlFor="category" className="form-label">Category</label>
                <select 
                    id="category" 
                    name="category" 
                    className="form-input"
                    value={Data.category} 
                    onChange={(e) => handleChange(e)}
                >
                    <option value="">Select option</option>
                    {showCat}
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="name" className="form-label">Title</label>
                <input
                    id="name"
                    type="text"
                    name="title"
                    className="form-input"
                    value={Data.title || ""}
                    onChange={(e) => handleChange(e)}
                    placeholder="Enter user's name"
                />
            </div>

            <div className="form-group">
                <label htmlFor="description" className="form-label">Description</label>
                <input
                    id="description"
                    type="text"
                    name="description"
                    className="form-input"
                    value={Data.description}
                    onChange={(e) => handleChange(e)}
                    placeholder="Enter Product description"
                />
            </div>

            <div className="form-group">
                <label htmlFor="price" className="form-label">Price</label>
                <input
                    id="price"
                    type="text"
                    name="price"
                    className="form-input"
                    value={Data.price || ""}
                    onChange={(e) => handleChange(e)}
                    placeholder="Enter Product Price"
                />
            </div>

            <div className="form-group">
                <label htmlFor="discount" className="form-label">Discount</label>
                <input
                    id="discount"
                    type="text"
                    name="discount"
                    className="form-input"
                    value={Data.discount || ""}
                    onChange={(e) => handleChange(e)}
                    placeholder="Enter Product Discount"
                />
            </div>

            <div className="form-group">
                <label htmlFor="About" className="form-label">About</label>
                <input
                    id="About"
                    type="text"
                    name="About"
                    className="form-input"
                    value={Data.About || ""}
                    onChange={(e) => handleChange(e)}
                    placeholder="Enter Product About"
                />
            </div>

            <div className="form-group">
                <label htmlFor="stock" className="form-label">stock</label>
                <input
                    id="stock"
                    type="text"
                    name="stock"
                    className="form-input"
                    value={Data.stock || ""}
                    onChange={(e) => handleChange(e)}
                    placeholder="Enter Product stock"
                />
            </div>

                        <div className="form-group">
  <label htmlFor="image" className="form-label">
    Images
  </label>

  <input
    hidden
    ref={upload}
    multiple
    id="image"
    type="file"
    name="image"
    accept="image/*"
    className="form-input"
    onChange={handleImages}
  />

  <button
    type="button"
    className="image-upload"
    onClick={handleUploadImage}
  >
    <img src={upImage} alt="" className="image-upload__icon" />
    <span className="image-upload__text">
      <strong>Add product images</strong>
      <small>Choose one or more images from your device</small>
    </span>
    <span className="image-upload__arrow" aria-hidden="true">↗</span>
  </button>

  {image?.length > 0 && (
    <div className="image-upload__files" aria-live="polite">
      {image.map((file, index) => (
        <span className="image-upload__file" key={`${file.name}-${index}`}>
          {file.id}
        </span>
      ))}
    </div>
  )} 
 </div>

            <div>
                {displayServerImages}  
            </div>
            <div>
                {displayImages}  
            </div>


            

            <button type="submit" className="form-button">
                Update Product
            </button>
        </form>
    </div>
 </div>

    )
}