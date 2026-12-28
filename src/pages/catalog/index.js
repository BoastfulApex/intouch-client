import CatalogContent from "@/components/Catalog/CatalogContent";
import CatalogHeader from "@/components/Catalog/CatalogHeader";
import Contacts from "@/components/Contacts/Contacts";
import Partners from "@/components/Partners/Partners";
import Product from "@/components/Product/Product";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";

import { useRouter } from "next/router";

export default function CatalogPage({ products }) {
    const router = useRouter()

    return (
        <>
            <Head>
                <title>Каталог интерактивных панелей и инфокиосков — Intouch</title>
                <meta name="description" content="Каталог продукции Intouch: интерактивные сенсорные панели, интерактивные доски, инфокиоски и профессиональные экраны в Ташкенте. Цены и характеристики." />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.png" />
                <link rel="canonical" href="https://intouch.uz/catalog" />
                <meta property="og:type" content="website" />
                <meta property="og:title" content="Каталог интерактивных панелей и инфокиосков — Intouch" />
                <meta property="og:description" content="Интерактивные сенсорные панели, доски, инфокиоски и профессиональные экраны в Ташкенте." />
                <meta property="og:url" content="https://intouch.uz/catalog" />
            </Head>
            <section className="container" id="intro">
                <div className="hero">
                    <div className="hero__title">
                        <div className="hero__inner">
                            <div className="hero__inner-content">
                                <p className="hero__inner-text">Лучшее</p>
                                <p className="hero__inner-subtext">качество</p>
                            </div>
                            <p className="hero__inner-info">Широкий ассортимент интерактивных сенсорных панелей и экранов в Ташкенте</p>
                        </div>
                        <p className="hero__title-text">только с нами</p>
                        <p className="hero__p">Широкий ассортимент интерактивных сенсорных панелей и экранов в Ташкенте</p>
                    </div>
                </div>
                <div className="catalog">
                    <CatalogHeader />
                    <CatalogContent products={products} />
                </div>
            </section>
            <div className="container">
                <Partners />
                <Contacts />
            </div>
        </>
    );
}

export async function getServerSideProps(context) {
    const productsRes = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_URL}/api/products/?populate=*&pagination[pageSize]=100`
    );
    
    const productsJson = await productsRes.json();

    const products = productsJson.data;

    return {
        props: {
            products,
        },
    };
}