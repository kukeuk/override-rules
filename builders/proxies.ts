// 构建 proxies 节点列表，目前只有 forceUDP 选项，影响节点的 udp 字段。
import type { ProxyNode } from "../types/proxy";
import type { ForceUDP } from "../types/args";

const HY2_HOP_SERVERS = new Set([
    "189.24.83.32",
    "189.24.111.167",
    "147.224.253.77",
    "144.24.26.104",
]);

export function buildProxies(nodes: ProxyNode[], forceUDP: ForceUDP): ProxyNode[] {
    return nodes.map((node) => {
        if (
            node.type === "hysteria2" &&
            typeof node.server === "string" &&
            (HY2_HOP_SERVERS.has(node.server) || node.server.startsWith("2603:c020:"))
        ) {
            node.ports = "20000-30000";
            node["hop-interval"] = 30;
            node.up = "200 Mbps";
            node.down = "200 Mbps";
        }
        switch (forceUDP) {
            case 0:
                node.udp = false;
                break;
            case 1:
                break;
            case 2:
                node.udp = true;
                break;
        }
        return node;
    });
}
