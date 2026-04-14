import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ClientTracker() {
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    date: "",
  });

  useEffect(() => {
    const saved = localStorage.getItem("clients");
    if (saved) setClients(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("clients", JSON.stringify(clients));
  }, [clients]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addClient = () => {
    if (!form.name || !form.phone || !form.address || !form.date) return;
    setClients([...clients, { ...form, id: Date.now() }]);
    setForm({ name: "", phone: "", address: "", date: "" });
  };

  const deleteClient = (id) => {
    setClients(clients.filter((c) => c.id !== id));
  };

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Trash Can Client Tracker</h1>

      <Card>
        <CardContent className="space-y-3 p-4">
          <Input name="name" placeholder="Client Name" value={form.name} onChange={handleChange} />
          <Input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} />
          <Input name="address" placeholder="Address" value={form.address} onChange={handleChange} />
          <Input name="date" type="date" value={form.date} onChange={handleChange} />
          <Button onClick={addClient}>Add Client</Button>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {clients.map((client) => (
          <Card key={client.id}>
            <CardContent className="p-4 flex justify-between items-center">
              <div>
                <p className="font-semibold">{client.name}</p>
                <p>{client.phone}</p>
                <p>{client.address}</p>
                <p className="text-sm text-gray-500">Next Clean: {client.date}</p>
              </div>
              <Button variant="destructive" onClick={() => deleteClient(client.id)}>
                Delete
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
