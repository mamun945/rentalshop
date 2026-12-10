import { getRecentEquipments } from '@/app/lib/action/home';
import ApprovedEquipmentGrid from '../allequipments/ApprovedEquipmentGrid';

const HomeRecentlyEquipmentPage = async() => {
     const products = await getRecentEquipments();
     console.log('products', products)
    return (
         <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4">

                <div className="text-center mb-10">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        Recently Added <span className="text-green-600">Equipment</span>
                    </h2>

                    <p className="text-gray-500 mt-3">
                        Explore the latest equipment added to ShopRent.
                    </p>
                </div>

                <ApprovedEquipmentGrid equipments={products} />

            </div>
        </section>
    );
};

export default HomeRecentlyEquipmentPage;