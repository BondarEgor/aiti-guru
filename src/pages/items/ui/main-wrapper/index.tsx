import cn from "classnames";
import { ProductsTable } from "../products-table";
import { Col } from "@ui/col";
import PlusCircle from "@icons/plus-circle.svg?react";
import Refresh from "@icons/refresh.svg?react";
import Sort from "@icons/sort.svg?react";
import { Typography } from "@ui/typography";
import { Button } from "@ui/button";
import { Row } from "@ui/row";
import { Skeleton } from "@ui/skeleton";
import { ITEMS_PER_PAGE } from "@pages/items/constants";
import s from "./styles.module.css";
import { AddItemModal } from "../add-item-modal";
import { Toast } from "@ui/toast";
import { Checkbox } from "@ui/checkbox";
import { FILTERS } from "./constants";
import { useProductsPage } from "@pages/items/hooks/use-product-page";
import { useToast } from "@ui/toast/use-toast";

export const MainWrapper = () => {
  const { onOpen, ...toast } = useToast();

  const { state, actions } = useProductsPage();

  const {
    loading,
    isEmpty,
    isEveryItemSelected,
    selectedItems,
    chosenFilter,
    order,
    products,
    total,
    page,
  } = state;

  const {
    toggleFilter,
    refresh,
    updateOrder,
    handleSelectAll,
    setPage,
    setSelectedItems,
  } = actions;

  const renderContent = () => {
    if (loading) {
      return (
        <Col gap={10}>
          {Array.from({ length: ITEMS_PER_PAGE }).map(() => (
            <Skeleton height={71} />
          ))}
        </Col>
      );
    }

    if (isEmpty) {
      return (
        <Col flex={1} className={s.empty}>
          <Typography text="По вашему запросу нет данных" />
          <Typography text="Попробуйте изменить фильтры" />
        </Col>
      );
    }

    return (
      <ProductsTable
        selectedItems={selectedItems}
        chosenFilter={chosenFilter}
        onSelectProduct={setSelectedItems}
        products={products}
        total={total}
        page={page}
        onPageChange={setPage}
      />
    );
  };

  return (
    <Col flex={1}>
      <Col flex={1} className={s.layout}>
        <Row justifyContent="space-between">
          <Typography as="h2" text="Все позиции" />

          <Row gap={8}>
            <Button onClick={refresh} className={s.refreshBtn}>
              <Refresh className={cn(s.refresh, loading && s.loading)} />
            </Button>

            <Button onClick={updateOrder} className={s.orderBtn}>
              <Sort className={cn(s.sort, order === "asc" && s.rotated)} />
            </Button>

            <Button
              className={s.add}
              commandfor="add-item"
              command="show-modal"
              color="primary"
              icon={PlusCircle}
            >
              Добавить
            </Button>

            <AddItemModal onOpenToast={onOpen} />
          </Row>
        </Row>

        <Col>
          <div className={s.row}>
            <Checkbox
              onChange={handleSelectAll}
              checked={products.length > 0 && isEveryItemSelected}
            />

            {FILTERS.map(({ id, value }) => (
              <div
                className={cn(s.filter, chosenFilter === id && s.active)}
                onClick={() => toggleFilter(id)}
              >
                <Typography className={s.option} key={id} text={value} />
              </div>
            ))}
          </div>
          {renderContent()}
        </Col>
      </Col>
      <Toast text="Успешно добавлено" {...toast} />;
    </Col>
  );
};
