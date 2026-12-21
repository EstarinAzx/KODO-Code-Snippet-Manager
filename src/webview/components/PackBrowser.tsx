import { h } from 'preact';
import { useState } from 'preact/hooks';
import { TemplatePack, PackManifest } from '../hooks/useKodoState';
import { PackCard } from './PackCard';
import { vscode } from '../lib/vscodeApi';
import { DownloadIcon } from '../lib/icons';

interface PackBrowserProps {
    packs: PackManifest[];
    installedPacks: TemplatePack[];
    onClose: () => void;
}

export function PackBrowser({ packs, installedPacks, onClose }: PackBrowserProps) {
    const [search, setSearch] = useState('');

    // Merge available packs with install status
    const builtinList: TemplatePack[] = packs.map(manifest => {
        const installed = installedPacks.find(p => p.id === manifest.id);
        return {
            id: manifest.id,
            name: manifest.name,
            description: manifest.description,
            author: manifest.author,
            version: manifest.version,
            language: manifest.language,
            icon: manifest.icon,
            snippetCount: manifest.snippets.length,
            installed: installed?.installed ?? false,
            builtin: true,
            installedAt: installed?.installedAt ?? 0,
        };
    });

    // Installed packs with no built-in manifest (imported from file, or from the removed community registry) stay listed so they can be uninstalled.
    const otherInstalled = installedPacks.filter(p => p.installed && !packs.some(m => m.id === p.id));
    const packList = [...builtinList, ...otherInstalled];

    const filteredPacks = search.trim()
        ? packList.filter(p =>
            p.name.toLowerCase().includes(search.toLowerCase()) ||
            p.language.toLowerCase().includes(search.toLowerCase())
        )
        : packList;

    const handleInstall = (packId: string) => {
        vscode.postMessage({ type: 'installPack', packId });
    };

    const handleUninstall = (packId: string) => {
        vscode.postMessage({ type: 'uninstallPack', packId });
    };

    const handleImportPack = () => {
        vscode.postMessage({ type: 'importPack' });
    };

    return (
        <div class="kodo-modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
            <div class="kodo-modal">
                {/* Header */}
                <div class="flex items-center justify-between mb-3" style={{ minHeight: '28px' }}>
                    <h3 class="text-sm font-bold">Template Packs</h3>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
                    <div class="mb-4">
                        <input
                            type="text"
                            class="kodo-input"
                            placeholder="Search packs..."
                            value={search}
                            onInput={(e) => setSearch((e.target as HTMLInputElement).value)}
                        />
                    </div>

                    <div class="flex flex-col gap-3" style={{ flex: 1, overflowY: 'auto', minHeight: 0 }}>
                        {filteredPacks.length === 0 ? (
                            <div class="text-xs text-center py-6" style={{ color: 'var(--vscode-descriptionForeground)' }}>
                                No packs found
                            </div>
                        ) : (
                            filteredPacks.map(pack => (
                                <PackCard
                                    key={pack.id}
                                    pack={pack}
                                    expanded={true}
                                    onInstall={() => handleInstall(pack.id)}
                                    onUninstall={() => handleUninstall(pack.id)}
                                />
                            ))
                        )}
                    </div>

                    {/* Footer */}
                    <div class="flex items-center justify-between pt-3 mt-auto" style={{ borderTop: '1px solid var(--vscode-widget-border, rgba(255,255,255,0.1))' }}>
                        <button
                            class="kodo-btn-secondary flex items-center gap-1.5"
                            onClick={handleImportPack}
                            style={{ fontSize: '11px' }}
                        >
                            <DownloadIcon size={12} /> Import from file
                        </button>
                        <button class="kodo-btn-secondary" onClick={onClose}>Close</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
