
'use client';

import { useState, useMemo } from 'react';
import { useFirestore, useCollection, useUser } from '@/firebase';
import { collection, doc, deleteDoc, setDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Trash2, Image as ImageIcon, Lock, Plus } from 'lucide-react';
import Navigation from '@/components/Navigation';

export default function AdminCMSPage() {
  const db = useFirestore();
  const { user, isUserLoading } = useUser();
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({ id: '', name: '', url: '', altText: '' });

  const imagesQuery = useMemo(() => {
    if (!db) return null;
    return collection(db, 'images');
  }, [db]);

  const { data: images, isLoading: isImagesLoading } = useCollection(imagesQuery as any);

  const handleAddImage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!db) return;

    const imageId = formData.id || Math.random().toString(36).substring(7);
    const docRef = doc(db, 'images', imageId);
    
    await setDoc(docRef, {
      ...formData,
      id: imageId,
      uploadDate: new Date().toISOString(),
    });

    setFormData({ id: '', name: '', url: '', altText: '' });
    setIsAdding(false);
  };

  const handleDelete = async (id: string) => {
    if (!db) return;
    await deleteDoc(doc(db, 'images', id));
  };

  if (isUserLoading) return <div className="h-screen flex items-center justify-center font-black uppercase italic tracking-widest">Scanning Authorization...</div>;

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white p-8 space-y-8 text-center">
        <Lock size={48} className="animate-pulse mx-auto" />
        <h1 className="text-4xl font-black uppercase italic tracking-tighter">Access Restricted</h1>
        <p className="text-muted-foreground font-medium">Please authenticate to access the CMS portal.</p>
        <Button variant="outline" className="rounded-none border-black font-black uppercase tracking-widest h-14 px-12" onClick={() => window.location.href = '/'}>
          Return to Hub
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-body selection:bg-black selection:text-white">
      <Navigation />
      <main className="container mx-auto px-6 py-12 md:py-20 max-w-6xl animate-reveal">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="space-y-4">
            <div className="bg-black w-12 h-12 flex items-center justify-center">
              <ImageIcon className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-5xl md:text-6xl font-black tracking-tighter uppercase italic leading-none">CMS Core</h1>
            <p className="text-muted-foreground text-lg font-medium">Protocol Metadata & Asset Management</p>
          </div>
          <Button 
            className="rounded-none h-14 px-8 bg-black text-white font-black uppercase tracking-widest hover:scale-105 transition-transform w-full md:w-auto"
            onClick={() => setIsAdding(!isAdding)}
          >
            {isAdding ? 'Cancel' : <><Plus className="mr-2 h-5 w-5" /> New Asset</>}
          </Button>
        </div>

        {isAdding && (
          <Card className="rounded-none border-2 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] mb-16 animate-reveal">
            <CardHeader className="border-b-2 border-black">
              <CardTitle className="text-xl font-black uppercase tracking-tight">Register New Asset</CardTitle>
            </CardHeader>
            <CardContent className="pt-8">
              <form onSubmit={handleAddImage} className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase tracking-widest">Asset Name</Label>
                  <Input 
                    value={formData.name} 
                    onChange={e => setFormData({...formData, name: e.target.value})} 
                    placeholder="hero-v2-alt" 
                    required 
                    className="rounded-none border-black"
                  />
                </div>
                <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase tracking-widest">Asset URL</Label>
                  <Input 
                    value={formData.url} 
                    onChange={e => setFormData({...formData, url: e.target.value})} 
                    placeholder="https://images.unsplash.com/..." 
                    required 
                    className="rounded-none border-black"
                  />
                </div>
                <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase tracking-widest">Alt Text</Label>
                  <Input 
                    value={formData.altText} 
                    onChange={e => setFormData({...formData, altText: e.target.value})} 
                    placeholder="Abstract data landscape" 
                    required 
                    className="rounded-none border-black"
                  />
                </div>
                <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase tracking-widest">Custom ID (Optional)</Label>
                  <Input 
                    value={formData.id} 
                    onChange={e => setFormData({...formData, id: e.target.value})} 
                    placeholder="protocol-hero" 
                    className="rounded-none border-black"
                  />
                </div>
                <Button type="submit" className="md:col-span-2 h-16 rounded-none bg-black text-white font-black uppercase tracking-widest hover:bg-black/90">
                  Register Asset
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        <div className="border-2 border-black overflow-x-auto">
          <Table className="min-w-[600px]">
            <TableHeader className="bg-black text-white">
              <TableRow className="border-b-0 hover:bg-black">
                <TableHead className="font-black uppercase text-[10px] tracking-[0.2em] text-white">Preview</TableHead>
                <TableHead className="font-black uppercase text-[10px] tracking-[0.2em] text-white">Asset Name</TableHead>
                <TableHead className="font-black uppercase text-[10px] tracking-[0.2em] text-white">ID</TableHead>
                <TableHead className="font-black uppercase text-[10px] tracking-[0.2em] text-white text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isImagesLoading ? (
                <TableRow>
                  <TableCell colSpan={4} className="h-40 text-center italic font-bold">Scanning Repository...</TableCell>
                </TableRow>
              ) : images?.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="h-40 text-center italic font-bold">Repository Empty</TableCell>
                </TableRow>
              ) : images?.map((img) => (
                <TableRow key={img.id} className="border-b border-black/10 hover:bg-black/5 group">
                  <TableCell>
                    <div className="w-12 h-12 border border-black overflow-hidden relative grayscale group-hover:grayscale-0 transition-all">
                      <img src={img.url} alt={img.altText} className="object-cover w-full h-full" />
                    </div>
                  </TableCell>
                  <TableCell className="font-bold italic uppercase">{img.name}</TableCell>
                  <TableCell className="font-mono text-xs opacity-40">{img.id}</TableCell>
                  <TableCell className="text-right">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="hover:bg-black hover:text-white rounded-none"
                      onClick={() => handleDelete(img.id)}
                    >
                      <Trash2 size={16} />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </main>
    </div>
  );
}
