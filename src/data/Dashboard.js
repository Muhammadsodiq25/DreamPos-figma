import totalImg1 from "../assets/dashboard-total-img1.png"
import totalImg2 from "../assets/dashboard-total-img2.png"
import totalImg3 from "../assets/dashboard-total-img3.png"
import totalImg4 from "../assets/dashboard-total-img4.png"
import summaryImg1 from "../assets/dashboard-summary-cart-img1.png"
import summaryImg2 from "../assets/dashboard-summary-cart-img2.png"
import summaryImg3 from "../assets/dashboard-summary-cart-img3.png"
import summaryImg4 from "../assets/dashboard-summary-cart-img4.png"
import salespurchaseTopImg from "..//assets/dashboard-sales_purchase-left-top-img.png"
import sales_purchase_right_mid_img1 from "../assets/dashboard-sales_purchase-right-mid-cart-img1.png"
import sales_purchase_right_mid_img2 from "../assets/dashboard-sales_purchase-right-mid-cart-img2.png"
import sales_purchase_right_mid_img3 from "../assets/dashboard-sales_purchase-right-mid-cart-img3.png"

export const top = {
    title: 'Welcome, ',
    date: '01 Jan 2024 - 07 Jan 2024'
}

export const total = [
    {
        img: totalImg1,
        title: 'Total Sales',
        price: '$48,988,078',
        prog: '+22%',
        progbg: '#EEFAF1',
        progCol: '#3EB780',
        bg: '#FE9F43'
    },
    {
        img: totalImg2,
        title: 'Total Sales Return',
        price: '$16,478,145',
        prog: '-22%',
        progbg: '#FFEDE9',
        progCol: '#E70D0D',
        bg: '#092C4C'
    },
    {
        img: totalImg3,
        title: 'Total Purchase',
        price: '$24,145,789',
        prog: '-22%',
        progbg: '#EEFAF1',
        progCol: '#3EB780',
        bg: '#0E9384'
    },
    {
        img: totalImg4,
        title: 'Total Purchase Return',
        price: '$18,458,747',
        prog: '-22%',
        progbg: '#EEFAF1',
        progCol: '#3EB780',
        bg: '#155EEF'
    }
]

export const summary = [
    {
        price: '$8,458,798',
        type: 'Profit',
        prog: '+35%',
        progSpan: 'vs Last Month',
        progCol: '#3EB780',
        btn: 'View All',
        img: summaryImg1
    },
    {
        price: '$48,988,78',
        type: 'Invoice Due',
        prog: '-19%',
        progSpan: 'vs Last Month',
        progCol: '#FF1010',
        btn: 'View All',
        img: summaryImg2
    },
    {
        price: '$8,980,097',
        type: 'Total Expenses',
        prog: '+41%',
        progSpan: 'vs Last Month',
        progCol: '#3EB780',
        btn: 'View All',
        img: summaryImg3
    },
    {
        price: '$78,458,798',
        type: 'Total Payment Returns',
        prog: '-20%',
        progSpan: 'vs Last Month',
        progCol: '#FFCFCF',
        btn: 'View All',
        img: summaryImg4
    },
]

export const sales_purchase_top = {
    img: salespurchaseTopImg,
    title: 'Sales & Purchase',
    btns: ['1D', '1W', '1W', '1M ', '3M', '6M', '1Y']
}

export const sales_purchase_right_user = [
    {
        img: sales_purchase_right_mid_img1,
        title: 'Suppliers',
        cont: '6987'
    },
    {
        img: sales_purchase_right_mid_img2,
        title: 'Customer',
        cont: '4896'
    },
    {
        img: sales_purchase_right_mid_img3,
        title: 'Orders',
        cont: '487'
    },
]

export const products = [
    {
        
    }
]