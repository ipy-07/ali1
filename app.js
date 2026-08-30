<script>
    const API_URL = 'http://localhost:3000/api/products';

    // وظيفة لجلب المنتجات من الباك إيند وعرضها
    async function fetchProducts() {
            try {
                const response = await fetch(API_URL);
    const products = await response.json();
    const listDiv = document.getElementById('products-list');
    listDiv.innerHTML = ''; // تفريغ النص القديم

                products.forEach(p => {
        listDiv.innerHTML += `
                        <div class="product-item">
                            <span><strong>${p.name}</strong></span>
                            <span>${p.price} ريال</span>
                        </div>

                });
            } catch (error) {
                document.getElementById('products-list').innerText = 'فشل الاتصال بالسيرفر!';
            }
        }

        // إرسال منتج جديد للباك إيند عند إرسال الفورم
        document.getElementById('product-form').addEventListener('submit', async (e) => {
            e.preventDefault(); // منع الصفحة من التحديث
            
            const name = document.getElementById('prod-name').value;
            const price = document.getElementById('prod-price').value;

            await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, price })
            });

            // تفريغ الحقول وتحديث القائمة فوراً
            document.getElementById('prod-name').value = '';
            document.getElementById('prod-price').value = '';
            fetchProducts();
        });

        // تشغيل الجلب التلقائي أول ما تفتح الصفحة
        fetchProducts();
    </script>