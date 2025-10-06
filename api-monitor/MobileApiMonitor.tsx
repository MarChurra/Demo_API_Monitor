import React from "react";
import { Button } from "@/components/ui/button";
import {
  SquareArrowUpRight,
  Clock9,
  TriangleAlert,
  Hourglass,
  Bell,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import MobileThemeToggle from "@/components/ui/MobileThemeToggle";

import RequestPerEndpointChart from "./RequestPerEndpointChart";
import ErrorsPerEndpointGraph from "./ErrorsPerEndpointGraph";
import LatencyChart from "./LatencyChart";
import SlowerRoutesChart from "./slowerRoutesChart";
import UsedResourcesChart from "./UsedResources";
import LastAPIRequestsTable from "./LastAPIRequestsTable";

import ChartLabel from "./ChartLabel";
import { labelItems as RequestPerEndpointLabel } from "./RequestPerEndpointChart";
import { labelItems as ErrorsPerEndpointGraphLabel } from "./ErrorsPerEndpointGraph";
import { labelItems as SlowerRoutesChartLabel } from "./slowerRoutesChart";

const stats = [
  {
    title: "Total de Pedidos",
    value: "100",
    change: "+5%",
    trend: "up",
    icon: SquareArrowUpRight,
    color: "bg-blue-500",
    status: "safe",
  },
  {
    title: "API Uptime",
    value: "45%",
    change: "-50%",
    trend: "down",
    icon: Clock9,
    status: "warning",
    color: "bg-green-500",
  },
  {
    title: "Qtd.Erros",
    value: "60",
    change: "+60%",
    trend: "down",
    icon: TriangleAlert,
    status: "warning",
    color: "bg-red-500",
  },
  {
    title: "Latência Média",
    value: "300ms",
    change: "-10%",
    trend: "up",
    icon: Hourglass,
    status: "safe",
    color: "bg-purple-500",
  },
];

const MobileApiMonitor = () => {
  return (
    <div className="h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="bg-card border-b border-border shadow-sm p-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Monitor API</h1>
          <p className="text-sm text-muted-foreground">Terminal Mobile</p>
        </div>
        <div className="flex items-center space-x-2">
          <MobileThemeToggle />
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Bell className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat) => {
            const isWarning = stat.status === "warning";
            const statusColor = isWarning && "text-red-500";

            return (
              <Card
                key={stat.title}
                className="p-3 shadow-sm border-border bg-card"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <div
                        className={`p-1.5 rounded-md ${stat.color.replace(
                          "bg-",
                          "bg-opacity-10 bg-"
                        )} dark:bg-opacity-20`}
                      >
                        <stat.icon
                          className={`h-3 w-3 ${stat.color.replace(
                            "bg-",
                            "text-"
                          )}`}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {stat.title}
                      </span>
                    </div>
                    <div className="mt-1">
                      <div className={`text-lg font-bold ${statusColor}`}>
                        {stat.value}
                      </div>
                      <div
                        className={`text-xs ${
                          stat.trend === "up"
                            ? "text-green-600 dark:text-green-400"
                            : "text-red-600 dark:text-red-400"
                        }`}
                      >
                        {stat.change}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Chart Section */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
          {/* API Requests Chart */}
          <Card className="p-4">
            <div className="mb-3">
              <h3 className="text-sm font-medium text-muted-foreground">
                Total de Pedidos por Endpoint
              </h3>
              <p className="text-xs text-muted-foreground">Últimas 24 horas</p>
            </div>
            <RequestPerEndpointChart />
            <ChartLabel items={RequestPerEndpointLabel} />
          </Card>

          {/* API Errors Chart */}
          <Card className="p-4">
            <div className="mb-3">
              <h3 className="text-sm font-medium text-muted-foreground">
                Total de Erros por Endpoint
              </h3>
              <p className="text-xs text-muted-foreground">Últimas 24 horas</p>
            </div>
            <ErrorsPerEndpointGraph />
            <ChartLabel items={ErrorsPerEndpointGraphLabel} />
          </Card>

          {/* Latency Chart */}
          <Card className="p-4">
            <div className="mb-3">
              <h3 className="text-sm font-medium text-muted-foreground">
                Latência
              </h3>
              <p className="text-xs text-muted-foreground">
                Média últimas 24 horas
              </p>
            </div>
            <LatencyChart />
          </Card>

          {/* Slower Routes */}
          <Card className="p-4">
            <div className="mb-3">
              <h3 className="text-sm font-medium text-muted-foreground">
                TOP Routes Lentas
              </h3>
              <p className="text-xs text-muted-foreground">
                Média últimas 24 horas
              </p>
            </div>
            <SlowerRoutesChart />
            <ChartLabel items={SlowerRoutesChartLabel} />
          </Card>

          {/* Used Resources */}
          <Card className="p-4 col-span-full">
            <div className="mb-3">
              <h3 className="text-sm font-medium text-muted-foreground">
                Recursos Consumidos
              </h3>
              <p className="text-xs text-muted-foreground">Últimas 24 horas</p>
            </div>
            <UsedResourcesChart />
          </Card>
        </div>
        
        {/*Last API Requests*/}
        <LastAPIRequestsTable />
      </div>
    </div>
  );
};

export default MobileApiMonitor;
