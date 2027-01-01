import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRightToBracket, faCartPlus, faCirclePlus, faGear, faLayerGroup, faPen, faUserPlus, faUsers } from "@fortawesome/free-solid-svg-icons";
import { faProductHunt } from "@fortawesome/free-brands-svg-icons";


export const Links  = [
    {
        Content: "Users",
        Path: "users",
        Icon: faUsers,
        Role: "1995"
    },
    {
        Content: "Add User",
        Path: "adduser",
        Icon: faUserPlus,
        Role: "1995"
    },
    {
        Content: "Products",
        Path: "products",
        Icon: faProductHunt,
        Role: "1995"
    },
    {
        Content: "Add Products",
        Path: "addproduct",
        Icon: faCartPlus,
        Role: "1995"
    },
    {
        Content: "Writer",
        Path: "writer",
        Icon: faPen,
        Role: ["1995", "2001", "1996"]
    },
    {
        Content: "Category",
        Path: "category",
        Icon: faLayerGroup,
        Role: ["1995", "1999"]
    },
    {
        Content: "Add Category",
        Path: "addcategory",
        Icon: faCirclePlus,
        Role: ["1995", "1999"]
    },
    {
        Content: "settings",
        Path: "settings",
        Icon: faGear,
        Role: ["1995", "2001", "1996"]
    }
]