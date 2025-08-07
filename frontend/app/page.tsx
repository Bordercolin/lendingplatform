import Header from "@/components/navigation/header-home";


export default function Home() {
  return (
    <>
      <header>
        <Header/>
      </header>
      
      <main className="container mx-auto p-4">
        <section className="text-center my-8">
          <h1 className="text-4xl font-bold">Welcome to ShareDepot</h1>
          <p className="text-lg mt-4">Your one-stop solution for lending and borrowing items with ease.</p>
        </section>
        <section className="my-8">
          <h2 className="text-2xl font-semibold">Featured Items</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div className="border p-4 rounded border-black">
              <img src="/images/e-step.png" alt="Item 1" className="w-full h-48 object-contain rounded" />
              <h3 className="text-xl mt-2">Item 1</h3>
              <p className="text-gray-600">Description of item 1.</p>
            </div>
            <div className="border p-4 rounded border-black">
              <img src="/images/e-bike.png" alt="Item 2" className="w-full h-48 object-contain rounded" />
              <h3 className="text-xl mt-2">Item 2</h3>
              <p className="text-gray-600">Description of item 2.</p>
            </div>
            <div className="border p-4 rounded border-black">
              <img src="/images/ps5.png" alt="Item 3" className="w-full h-48 object-contain rounded" />
              <h3 className="text-xl mt-2">Item 3</h3>
              <p className="text-gray-600">Description of item 3.</p>
            </div>
          </div>
        </section>
        <section className="my-8">
          <h2 className="text-2xl font-semibold">How It Works</h2>
          <p className="mt-4">LendEase makes it simple to lend and borrow items. Just browse the available items, request to borrow, and enjoy!</p>
        </section>
      </main>
      
    </>
  );
}
