import icon1 from "../assets/sidebar-link-icon1.png"
import icon2 from "../assets/sidebar-link-icon2.png"
import icon3 from "../assets/sidebar-link-icon3.png"
import icon4 from "../assets/sidebar-link-icon4.png"
import icon5 from "../assets/sidebar-link-icon5.png"
import icon6 from "../assets/sidebar-link-icon6.png"
import icon7 from "../assets/sidebar-link-icon7.png"
import icon8 from "../assets/sidebar-link-icon8.png"
import icon9 from "../assets/sidebar-link-icon9.png"
import icon10 from "../assets/sidebar-link-icon10.png"
import icon11 from "../assets/sidebar-link-icon11.png"
import icon12 from "../assets/sidebar-link-icon15.png"
import icon13 from "../assets/sidebar-link-icon13.png"
import icon14 from "../assets/sidebar-link-icon14.png"

export const links = [
    {
        title: 'Main',
        links: [
            {
                text: 'Dashboard',
                icon: icon1,
                to: 'home'
            },
            {
                text: 'Super Admin',
                icon: icon2,
                to:'super_admin'
            },

        ]
    },
    {
        title: 'Inventory',
        links: [
            {
                text: 'Products',
                icon: icon3,
                to: '/products'
            },
            {
                text: 'Create Product',
                icon: icon4,
                to: '/create_product'
            },
            {
                text: 'Expired Products',
                icon: icon5,
                to: '/expired_products'
            },
            {
                text: 'Low Stocks',
                icon: icon6,
                to: '/low_stocks'
            },
            {
                text: 'Category',
                icon: icon7,
                to: '/category'
            },
            {
                text: 'Sub Category',
                icon: icon8,
                to: '/sub_category'
            },
            {
                text: 'Brands',
                icon: icon9,
                to: '/brands'
            },
            {
                text: 'Units',
                icon: icon10,
                to: '/units'
            },
            {
                text: 'Variant Attributes',
                icon: icon11,
                to: '/variant_attributes'
            },
            {
                text: 'Warranties',
                icon: icon12,
                to: '/warranties'
            },
            {
                text: 'Print Barcode',
                icon: icon13,
                to: '/print_barcode'
            },
            {
                text: 'Print QR Code',
                icon: icon14,
                to: '/print_qr_code'
            },
        ]
    }
]