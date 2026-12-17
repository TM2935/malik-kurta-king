import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Button from "./components/Button";
import Input from "./components/Input";
import Badge from "./components/Badge";
import Modal from "./components/Modal";

function App() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 p-8 text-center space-y-5">
        <h2 className="text-3xl font-bold text-dark">
          Week 1 Frontend Setup
        </h2>

        <Badge>Development Started</Badge>

        <Input placeholder="Enter your name" />

        <Button onClick={() => setOpen(true)}>
          Open Modal
        </Button>

        <Button variant="secondary">
          Secondary Button
        </Button>

        <Modal isOpen={open} onClose={() => setOpen(false)}>
          <h2 className="text-xl font-bold">
            Welcome!
          </h2>
          <p>Shared UI components are working.</p>
        </Modal>
      </main>

      <Footer />
    </div>
  );
}

export default App;