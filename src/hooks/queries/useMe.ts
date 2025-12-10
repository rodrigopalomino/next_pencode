import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { User } from "@/types";

/* ================================================================
 * Tipos de ejemplo (reemplázalos luego por los tuyos)
 * ================================================================ */

export interface Pen {
  id: number;
  title: string;
  html: string;
  css: string;
  js: string;
}

/* ================================================================
 * useMe()
 * ----------------------------------------------------------------
 * Hook para obtener la información del usuario logeado.
 * Usa GET /auth/me con cookies HttpOnly.
 * ================================================================ */

export const useMe = () =>
  useQuery<User>({
    // 🔑 Clave única para cache de React Query
    queryKey: ["me"],

    // 🔥 Petición GET con KY usando cookies
    queryFn: async () => {
      try {
        const data = await api.get("auth/me").json<User>();
        console.log("data => ", data);
        return data;
      } catch (err) {
        console.log("🔥 ERROR EN useMe:", err);
        throw err;
      }
    },

    // ❌ No reintentar si da 401
    retry: false,

    // OPCIONALES --- (Úsalas si lo necesitas más adelante)

    // ⛔ Ejecutar solo en navegador
    // enabled: typeof window !== "undefined",

    // 🎯 Tiempo que los datos son válidos sin re-fetch
    // staleTime: 1000 * 30,

    // 🧠 Tiempo que el cache permanece en memoria
    // cacheTime: 1000 * 60 * 5,

    // 🔄 Re-fetch cuando vuelves al tab
    // refetchOnWindowFocus: true,

    // ⏱ Re-fetch automático cada X ms
    // refetchInterval: 5000,

    // 🎨 Transformar datos antes de entregarlos
    // select: (data) => data.user,
  });

/* ================================================================
 * useUpdatePen()
 * ----------------------------------------------------------------
 * Mutation PATCH para actualizar un PEN.
 * ================================================================ */

/**
 * Tipado de las variables que recibe mutate()
 */
type UpdatePenVariables = {
  id: number;
  payload: Partial<Pen>; // permite actualizar solo algunos campos
};

/**
 * Tipado de la respuesta del backend
 */
type UpdatePenResponse = Pen;

export const useUpdatePen = () => {
  const queryClient = useQueryClient();

  return useMutation<UpdatePenResponse, Error, UpdatePenVariables>({
    /* ---------------------------------------------------------
     * mutationFn
     * Ejecuta el PATCH con KY.
     * --------------------------------------------------------- */
    mutationFn: async ({ id, payload }) => {
      return await api
        .patch(`pens/${id}`, {
          json: payload, // ⚠ con KY siempre va json para body JSON
        })
        .json<UpdatePenResponse>();
    },

    /* ---------------------------------------------------------
     * onSuccess
     * Se ejecuta cuando la actualización del Pen fue exitosa.
     * INVALIDA SOLO EL CACHE DEL PEN ACTUALIZADO:
     *
     * React Query v5 requiere:
     *
     *    invalidateQueries({ queryKey: [...] })
     *
     * Y NO un array plano como en v4.
     * --------------------------------------------------------- */
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["pen", variables.id],
      });
    },

    /* ---------------------------------------------------------
     * onError
     * Manejo global de errores en mutation.
     * --------------------------------------------------------- */
    onError: (error) => {
      console.error("❌ Error actualizando Pen:", error.message);
    },

    // OPCIONALES --- (Úsalas cuando lo necesites)

    // 🔁 Cuántos intentos hacer si falla
    // retry: 1,

    // 🧽 Ejecuta SIEMPRE (éxito o error)
    // onSettled: () => {
    //   console.log("Mutation terminó");
    // },
  });
};
